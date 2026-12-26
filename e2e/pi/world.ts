import { spawn, type ChildProcess } from 'node:child_process';
import {
	chmodSync,
	existsSync,
	mkdirSync,
	mkdtempSync,
	readFileSync,
	rmSync,
	writeFileSync
} from 'node:fs';
import { createServer, type IncomingMessage, type ServerResponse } from 'node:http';
import type { AddressInfo } from 'node:net';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

// Everything around chase-kiosk-helper.py, so its real main loop runs on any computer: a proxy
// that plays every host it talks to (CHASE, the sign-in provider, the captive portal checks), and
// stand-ins for the commands it runs. The world is the files in one folder, which the commands
// change and a test reads and changes: `online` while the network the Pi is joined to works.

const HELPER = resolve('pi-display/chase-kiosk-helper.py');
const CHASE = 'http://chase.test';
const IDP = 'http://idp.test';

/** The venue's WiFi as a saved NetworkManager profile, and what NetworkManager does with it */
const NMCLI = `#!/bin/sh
cd "$WORLD" || exit 1
echo "$*" >> nmcli.log
case "$*" in
*"-f UUID,TYPE,TIMESTAMP,NAME connection show"*)
	[ -e hotspot ] && echo "uuid-ap:802-11-wireless:2:chase-kiosk-hotspot"
	[ -e saved ] && echo "uuid-venue:802-11-wireless:1:$(cat saved)" ;;
"connection delete uuid uuid-venue") rm -f saved joined ;;
"device disconnect wlan0") rm -f joined ;;
"device wifi hotspot"*) rm -f joined; touch hotspot ;;
"connection delete chase-kiosk-hotspot") rm -f hotspot ;;
*"connection up uuid uuid-venue")
	[ -e saved ] && [ -e venue ] && [ ! -e hotspot ] && touch joined && exit 0
	# Looking for a network that isn't there takes a while
	sleep 6; exit 4 ;;
"device wifi connect"*) shift 3; echo "$1" > saved; [ -e venue ] && touch joined || exit 4 ;;
esac
exit 0
`;

/** Runs the helper with a wall clock that jumps ahead a day while the file `clock` exists */
const CLOCK = `import os, runpy, sys, time
wall = time.time
time.time = lambda: wall() + (86400 if os.path.exists(os.environ["WORLD"] + "/clock") else 0)
sys.argv = sys.argv[1:]
runpy.run_path(sys.argv[0], run_name="__main__")
`;

/** An ID token as far as the helper reads one: when it was issued, and when it expires */
const idToken = (seconds: number) =>
	`e30.${Buffer.from(JSON.stringify({ iat: 1_000, exp: 1_000 + seconds })).toString('base64url')}.x`;

export type World = Awaited<ReturnType<typeof startWorld>>;

/**
 * A Pi signed in and registered as a display, joined to the venue's WiFi, unless told otherwise
 * (`cable`: online without any WiFi,
 * `identity`: whether the sign-in provider answers, `idTokenLifetime`: in seconds, while the access
 * token lasts an hour).
 * `chase` answers /api/kiosk/status and may be replaced at any time.
 */
export async function startWorld({
	signedIn = true,
	saved = true,
	cable = false,
	identity = true,
	idTokenLifetime = 3600
} = {}) {
	const dir = mkdtempSync(join(tmpdir(), 'chase-pi-'));
	const at = (name: string) => join(dir, name);
	const has = (name: string) => existsSync(at(name));
	const read = (name: string) => (has(name) ? readFileSync(at(name), 'utf8') : '');
	const set = (name: string, on = true) =>
		on ? writeFileSync(at(name), '') : rmSync(at(name), { force: true });

	for (const folder of ['bin', 'state', 'run']) mkdirSync(at(folder));
	const command = (name: string, script: string) => {
		writeFileSync(at(`bin/${name}`), script);
		chmodSync(at(`bin/${name}`), 0o755);
		return at(`bin/${name}`);
	};
	writeFileSync(at('clock.py'), CLOCK);
	const nothing = '#!/bin/sh\nexit 0\n';
	set('venue');
	if (saved) {
		writeFileSync(at('saved'), 'Venue');
		set('joined');
	}
	if (cable) set('joined');
	writeFileSync(
		at('state/state.json'),
		JSON.stringify({
			device_id: 'bcdfghjkmnpqrtwz6789BCDFGHJKLM',
			device_secret: 'x'.repeat(43),
			...(signedIn && { refresh_token: 'refresh-0', registered: true })
		})
	);

	let uplink = true;
	const world = {
		chase: (res: ServerResponse) => void res.writeHead(204).end(),
		statusChecks: 0,
		deviceGrants: 0,
		grantPolls: 0,
		/** What the provider answers a display waiting for its sign-in */
		grant: (res: ServerResponse) =>
			void res.writeHead(400).end(JSON.stringify({ error: 'authorization_pending' })),
		refreshes: 0
	};
	const answer = (req: IncomingMessage, res: ServerResponse) => {
		const url = new URL(req.url ?? '/', 'http://unknown.test');
		// The network is gone: nothing gets an answer, whoever it is for
		if (!has('joined') || !uplink) return void req.socket.destroy();
		const json = (body: unknown) =>
			void res.writeHead(200, { 'content-type': 'application/json' }).end(JSON.stringify(body));
		const tokens = (n: number) =>
			json({
				access_token: 'access',
				id_token: idToken(idTokenLifetime),
				expires_in: 3600,
				refresh_token: `refresh-${n}`
			});

		if (url.origin === CHASE) {
			world.statusChecks++;
			return world.chase(res);
		}
		if (url.origin === IDP) {
			if (!identity) return void req.socket.destroy();
			if (url.pathname === '/device') {
				world.deviceGrants++;
				return json({
					device_code: 'code',
					user_code: 'ABCD',
					verification_uri: `${IDP}/activate`,
					interval: 1,
					expires_in: 600
				});
			}
			if (url.pathname === '/token') {
				let body = '';
				req.on('data', (chunk) => (body += chunk));
				req.on('end', () => {
					if (body.includes('refresh_token')) return tokens(++world.refreshes);
					world.grantPolls++;
					world.grant(res);
				});
				return;
			}
			return json({
				device_authorization_endpoint: `${IDP}/device`,
				token_endpoint: `${IDP}/token`
			});
		}
		// The operating systems' captive portal checks
		if (url.hostname === 'connectivitycheck.gstatic.com') return void res.writeHead(204).end();
		res.end(
			url.hostname === 'captive.apple.com'
				? '<HTML><HEAD><TITLE>Success</TITLE></HEAD><BODY>Success</BODY></HTML>'
				: 'Microsoft Connect Test'
		);
	};
	const proxy = createServer(answer);
	await new Promise<void>((done) => proxy.listen(0, '127.0.0.1', done));

	const freePort = () =>
		new Promise<number>((done) => {
			const probe = createServer().listen(0, '127.0.0.1', () => {
				const { port } = probe.address() as AddressInfo;
				probe.close(() => done(port));
			});
		});
	const screenPort = await freePort();
	const portalPort = await freePort();

	const helper: ChildProcess = spawn('python3', ['-u', at('clock.py'), HELPER], {
		stdio: ['ignore', 'pipe', 'pipe'],
		env: {
			PATH: process.env.PATH,
			WORLD: dir,
			http_proxy: `http://127.0.0.1:${(proxy.address() as AddressInfo).port}`,
			CHASE_BASE_URL: CHASE,
			OIDC_AUTHORITY: `${IDP}/.well-known/openid-configuration`,
			OIDC_CLIENT_ID: 'chase-kiosk',
			STATE_DIR: at('state'),
			BOOTSTRAP_DIR: at('run'),
			BOOTSTRAP_PORT: String(screenPort),
			HOTSPOT_GATEWAY: '127.0.0.1',
			PROVISION_HTTP_PORT: String(portalPort),
			PROVISION_PROBE_INTERVAL: '1',
			PROVISION_FAILURE_THRESHOLD: '2',
			SAVED_WIFI_RETRY_SECONDS: '3',
			NMCLI: command('nmcli', NMCLI),
			SYSTEMCTL: command('systemctl', nothing),
			QRENCODE: command('qrencode', nothing),
			IW: command('iw', nothing),
			IP: command('ip', nothing)
		}
	});
	let log = '';
	helper.stdout!.on('data', (data) => (log += data));
	helper.stderr!.on('data', (data) => (log += data));

	return Object.assign(world, {
		/** What the display shows: the page the helper last wrote */
		screen: () => read('run/index.html'),
		/** Where the display's own browser gets that page */
		screenUrl: `http://127.0.0.1:${screenPort}/`,
		/** The setup page a phone gets after joining the display's own WiFi */
		portal: `http://127.0.0.1:${portalPort}/`,
		state: () => JSON.parse(read('state/state.json')) as { refresh_token?: string },
		commands: () => read('nmcli.log'),
		log: () => log,
		has,
		/** The venue's WiFi goes away, or comes back */
		setVenue: (on: boolean) => {
			set('venue', on);
			if (!on) set('joined', false);
		},
		/** The internet behind the venue's WiFi, which itself stays up */
		setUplink: (on: boolean) => void (uplink = on),
		/** The Pi's clock syncs for the first time, and jumps */
		syncClock: () => set('clock'),
		/** The sign-in provider, while everything else on the internet answers */
		setIdentity: (on: boolean) => void (identity = on),
		stop: async () => {
			helper.kill('SIGKILL');
			proxy.closeAllConnections();
			await new Promise((done) => proxy.close(done));
			rmSync(dir, { recursive: true, force: true });
		}
	});
}
