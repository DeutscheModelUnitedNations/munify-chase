# MUNify CHASE — Pi display appliance

A headless Raspberry Pi 4 that boots straight into a full-screen, read-only
committee grid for the conference/committee it is assigned to. No keyboard,
no mouse, no per-device configuration in the image.

## How it works

1. **WiFi provisioning** (only when there's no upstream network) — the Pi
   brings up its own AP (`CHASE-Display-XXXX`, per-device PSK) and shows
   two QRs on screen:
   - **QR W** is a `WIFI:` payload: the operator's phone joins the AP in
     one tap.
   - **QR P** is the captive-portal URL (`http://10.42.0.1/`): the
     operator picks the venue's WiFi from a dropdown, enters the PSK,
     and the Pi connects. The captive-portal sheet usually auto-opens
     after joining; QR P is the fallback if it doesn't.
2. **OIDC sign-in** — the `chase-kiosk-auth` service runs the OAuth 2.0
   Device Authorization Grant against the kiosk's own Logto Application.
   Chromium shows **QR #1** (the Logto verification URL). A team member,
   conference admin or global admin (never a delegate: CHASE refuses to
   register a display signed in by one, and a display only reads
   conferences whose team its person is on, unless a global admin) scans it and signs in with their **own** CHASE credentials — there's no
   shared display account to manage or leak. CHASE tells device-flow
   sessions apart from normal browser logins by _how_ they authenticated
   (which Logto Application issued the token), not by who the person is,
   and forces every one of them read-only regardless of that person's real
   role — see the security note on `kioskOIDCHandle` in
   `src/api/services/kioskOIDC.ts` for the mechanism and why it can't grant
   more access than a plain browser login would.
3. The helper stores the refresh token, the device id and a device secret
   under `/var/lib/chase-kiosk` (root-only), exchanges tokens for a CHASE
   session, and Chromium moves to `/kiosk`. The id comes from the board's
   serial number, so it stays the same across SD cards; the secret
   (`secrets.token_urlsafe(32)`) is new on every fresh SD card. CHASE keeps
   only the secret's SHA-256 (`displayDevice.secretHash`): the first
   registration of an id stores it, and from then on only the Pi holding that
   secret is that display. The id alone, which the pairing QR shows, neither
   reads a conference nor takes the display over.
4. `/kiosk` shows **QR #2** (pairing) until an organizer assigns the
   device under **`/app/displays`** in CHASE (conference + optional
   committee). Then it renders the live grid.
5. Re-assignment and revocation propagate live (GraphQL subscriptions); no
   reboot. Subsequent boots skip QRs W/P (saved WiFi) and QR #1 (stored
   refresh token), going straight to pairing or the grid.

If the venue WiFi drops for more than ~3 minutes (configurable), the Pi
**auto-falls-back** to the AP/portal screen so the operator can switch
networks without SSH or a reflash. The OIDC session (refresh token on
disk) is preserved across the switch, and so is the saved WiFi: while no
phone uses the setup page, the Pi takes its setup network down every 3
minutes (`SAVED_WIFI_RETRY_SECONDS`) to try the saved one again, so after an
outage at the venue every display returns by itself.

**Wired (Ethernet) works with no extra setup.** `module.nix` only enables
NetworkManager (`networking.networkmanager.enable = true`) and never
excludes `eth0` or any other interface from it, so a plugged-in cable gets
NM's default managed-wired-device behavior: an auto-created DHCP profile
that activates on its own. The helper's `connectivity_ok()` probe is a
plain HTTP HEAD to the OIDC authority — it doesn't care which interface
carries the route. Right after boot the cable may still be waiting for its
DHCP lease, so when the first probe fails and an Ethernet port has a cable
in it (NetworkManager reports it as anything but "unavailable"), the helper
shows "waiting for the Ethernet connection" for up to
`ETHERNET_WAIT_SECONDS` (5) before it considers the setup network. Once
the cable is online the AP/portal WiFi flow never triggers and the device
goes straight to the OIDC device-grant screen. Unplugging Ethernet later
falls back to the WiFi AP/portal screen the same way a WiFi drop would.

**Venue captive portals** (hotel/conference-center WiFi that needs its own
browser sign-in before granting internet access): the Pi detects this case
after joining and, if its WiFi chip supports running as an access point and
a client at once (`iw list`'s "valid interface combinations"; most Pi 4/5
onboard chips do), automatically brings up a _second_ AP so the operator can
rejoin from their phone and complete the venue's sign-in — the venue network
never sees the Pi drop its connection while this happens. On hardware that
can't do this, or if the sign-in isn't completed within a few minutes, the
display falls back to suggesting either joining through a travel
router/hotspot instead (recommended — it absorbs the portal for everything
behind it) or asking venue IT to whitelist the Pi's WiFi MAC address, shown
on screen.

The Pi never receives the refresh token back from CHASE — Logto rotates
refresh tokens on use, so the helper stays the sole owner and re-seeds the
browser session (via a top-level form POST to `/api/kiosk/session`) before
the access token expires.

## Logto / OIDC prerequisites

- Create a **separate Logto Application** for the kiosk (distinct client id
  from `PUBLIC_OIDC_CLIENT_ID`, the normal web app's) and enable **only the
  Device flow** on it — no Authorization Code / implicit grant. This is a
  real security requirement, not just tidiness: CHASE tells a device-flow
  session apart from a normal login purely by _which application's token it
  is_ (`OIDC_KIOSK_CLIENT_IDS`), so if this Application could also be
  used for a normal interactive login, a token obtained that way would still
  be read-only-forced (this can only ever narrow access, never grant extra),
  but it would defeat the "how did this session authenticate" signal being
  meaningful — keep Device flow as the only enabled grant so that signal
  stays reliable.
- Any staff account can sign in through it — no dedicated display account
  or role to provision or rotate.
- Set `OIDC_KIOSK_CLIENT_IDS` (CHASE's server env) to this Application's
  client id. CHASE recognizes a display's token by the client it was issued
  to (`azp` / `client_id`), not by its audience, so no API resource belongs
  here: the normal web app's tokens can carry the same one.
- Recommended: a **long access-token TTL** (hours). The kiosk briefly
  reloads when it re-seeds the session each token period; a long TTL makes
  that rare. The **ID token TTL** has to be as long: the helper refreshes
  before the first of the two expires.

## Build & flash

```bash
cd pi-display
./build-image.sh        # prompts CHASE base URL + OIDC client only
# flash result/sd-image/*.img.zst to the SD card
```

WiFi is **not** baked into the image — every Pi self-provisions at first
boot. `local.nix` (URLs only) is generated by the builder and is
**gitignored**.

The image leaves out what a display does not need (`image.nix`), such as rescue
tools, `nixos-rebuild` and the firmware of other boards' WiFi chips. A USB WiFi
stick needs its firmware added there.

A TV with more than 1080p, such as a 4K one, is switched to 1080p. A Pi 4 is too slow
to draw more.

The gong plays over HDMI at full volume, the TV sets how loud it is. The headphone
jack is switched off.

`flake.lock` pins what goes into the image, Chromium included, so every build
is the same. Before flashing for a conference, run `nix flake update` in this
folder and commit the file, or the displays miss the security fixes since. A
NixOS release gets those for about seven months, then `flake.nix` needs the next
one.

A display set to _Default timezone_ in CHASE shows its own system's, which the
image sets to `Europe/Berlin`. Set `time.timeZone` in `local.nix` for another.

## Tests

- `bun run test:e2e:pi` runs the real helper script against stand-ins for the
  network, CHASE and the sign-in provider (`e2e/pi`).
- `nix build ./pi-display#checks.x86_64-linux.kiosk` boots the module in a
  virtual machine (`test.nix`). CI runs it when this folder changes.

## Operating

- **Assign / rename / revoke**: CHASE → `/app/displays`. Global admins see
  every device, including unassigned ones, and can (re)assign or unassign
  any of them. Whoever provisioned a device (signed it in via the device
  flow, QR #1) can also claim it themselves, once, for one of their own
  ADMIN/TEAM conferences — the pairing QR (QR #2) links straight to
  `/app/displays?focus=<id>` for exactly this. Conference admins/team
  members otherwise see and manage only devices already assigned to their
  conference; only global admins can reassign or unassign an already-claimed
  device.
- **Revoke a lost/stolen Pi**: toggle _Revoke_ on its row. The device
  immediately falls back to the revoked screen and reads nothing more, live
  queries included, but keeps its stored refresh token and secret, so
  restoring it later needs no re-pairing. Reads are bound to the display's
  secret, not to the person who signed it in, so the same person's other
  displays carry on.
- **Re-flash or replace the SD card**: the Pi keeps its id (board serial)
  but has a new secret, so CHASE refuses it and it shows the pairing QR.
  Click _Reset pairing_ on its row: the old secret is retired, so the old
  SD card can never pair with this row again, and the Pi pairs again on its
  next attempt with the row's name, conference and settings. A Pi with a new board is a new display. Reset only while the
  re-flashed Pi is on its pairing screen: until it registers, the next
  display signed in by staff with that id takes the row. Ids follow from the
  board serial, so they can be computed; if a stranger's display took it,
  it shows in the row's _Paired by_, and another reset hands it back.
- **Permanently retire a Pi**: _Revoke_, then _Delete_ (deletion is only
  ever reachable on an already-revoked device). The Pi's helper polls
  `/api/kiosk/status` on the same cadence as its connectivity checks; once
  it sees its row is gone it drops its locally-stored refresh token and
  falls back to a fresh device-authorization grant (QR #1). If it signs in
  again it comes back as a new, unassigned device that reads nothing until
  someone claims it. This is local cleanup, not revocation: it doesn't
  invalidate a copy of the token taken off the Pi, and a Pi that is offline
  when you delete it keeps its token until it is back online.
- **Switch venue WiFi**: do nothing — pull the upstream network and the
  Pi drops back to the AP/portal automatically after ~3 minutes; pick the
  new SSID from the dropdown. The CHASE session survives.
- **Compromised sign-in**: if a Pi or its refresh token was stolen, end
  the provisioning person's sessions in Logto (sign them out everywhere, or
  revoke the CHASE kiosk grant) and rotate their credentials if needed.
  Only the issuer can invalidate the refresh token itself; _Revoke_ and
  _Delete_ in CHASE can't. There's no shared secret to rotate
  application-wide.

## Security note (physical access)

The refresh token, device id, device secret, and per-device hotspot PSK are stored
unencrypted in `/var/lib/chase-kiosk` (Pi 4 has no TPM/secure element). A
stolen Pi exposes a refresh token bound to whichever staff member's account
signed it in — but that token is only ever usable read-only: CHASE forces
every device-flow session down the same kiosk-scoped, read-only path
regardless of the underlying account's real role (see the security note on
`kioskOIDCHandle`), so it can't be used to reach that person's normal
admin/team access even if they hold it. It also exposes the device's own
hotspot PSK (only used briefly during re-provisioning). Mitigations:
_Revoke_ stops the stolen device reading anything immediately, and it
stays revoked whatever the device registers; ending the provisioning
person's sessions in Logto is what actually invalidates the stolen refresh
token. _Reset pairing_ is no way to stop a stolen Pi: it retires the old
secret, but a thief holding a staff sign-in can make a new one and pair
again while the row waits. Use it only to replace an SD card you hold.
Treat physical access to venue displays accordingly.
