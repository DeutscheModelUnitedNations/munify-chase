/**
 * Builds the kiosk e2e database from scratch: drops and recreates it, migrates it and seeds
 * dev.yaml (the "Dev Conference" with its General Assembly and Security Council). The kiosk
 * config runs this before it starts its dev server, so every run starts from the same rows and
 * never touches the dev database.
 */
import { spawn } from 'node:child_process';
import pg from 'pg';

const DATABASE_URL = process.env.DATABASE_URL;
if (!DATABASE_URL) throw new Error('DATABASE_URL is not set');

const target = new URL(DATABASE_URL);
const name = target.pathname.slice(1);
if (!/^chase_e2e\w*$/.test(name)) {
	// This drops the database, so it refuses anything not made for it
	throw new Error(`Refusing to reset "${name}": the kiosk e2e database is named chase_e2e`);
}

const admin = new URL(DATABASE_URL);
admin.pathname = '/postgres';
const client = new pg.Client({ connectionString: admin.href });
await client.connect();
await client.query(`drop database if exists "${name}" with (force)`);
await client.query(`create database "${name}"`);
await client.end();

function run(script: string) {
	return new Promise<void>((resolve, reject) => {
		const proc = spawn('bun', ['run', script], { stdio: 'inherit' });
		proc.on('exit', (code) => (code === 0 ? resolve() : reject(new Error(`${script} failed`))));
	});
}

await run('db:migrate');
await run('db:seed:dev');
