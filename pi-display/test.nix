# The kiosk module booted in a virtual machine: `nix build .#checks.x86_64-linux.kiosk`.
# Chromium is a stand-in that only stays open, so this covers what systemd and the module do
# around it: the screen coming back after a crash, and the clock's timezone.
{ pkgs, module }:

(pkgs.extend (
  _: _: {
    chromium = pkgs.writeShellScriptBin "chromium" ''
      while true; do ${pkgs.coreutils}/bin/sleep 1; done
    '';
  }
)).testers.runNixOSTest {
  name = "chase-kiosk";
  nodes.pi = {
    imports = [ module ];
    services.chaseKiosk = {
      enable = true;
      baseUrl = "https://chase.test";
      oidcAuthority = "https://idp.test/.well-known/openid-configuration";
      oidcClientId = "chase-kiosk";
    };
    # No graphics card in here
    services.cage.environment = {
      WLR_BACKENDS = "headless";
      WLR_RENDERER = "pixman";
    };
  };
  testScript = ''
    chromium = "pgrep -x chromium"
    pi.wait_for_unit("cage-tty1.service")
    pi.wait_until_succeeds(chromium)

    with subtest("the clock shows German time"):
        assert "Europe/Berlin" in pi.succeed("readlink /etc/localtime")

    with subtest("the browser comes back after every crash"):
        # Signed in, the helper sleeps until the next token refresh. Offline as in here it
        # restarts the screen every few seconds, which would hide a missing restart
        pi.succeed("systemctl stop chase-kiosk-auth")
        for _ in range(6):
            pid = pi.succeed(chromium).strip()
            pi.succeed(f"kill -SEGV {pid}")
            pi.wait_until_succeeds(f"{chromium} | grep -vx {pid}", timeout=30)
  '';
}
