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
    # A sound card, and the client to ask PipeWire about it
    virtualisation.qemu.options = [
      "-audiodev none,id=a -device intel-hda -device hda-output,audiodev=a"
      # A 4K TV
      "-vga none -device virtio-gpu-pci,xres=3840,yres=2160"
    ];
    environment.systemPackages = [ pkgs.wlr-randr ];
    # Offline as in here, the helper restarts the screen every few seconds, which would hide a
    # missing restart and take the sound card away in between
    systemd.services.chase-kiosk-auth.wantedBy = pkgs.lib.mkForce [ ];
    # No 3D graphics in here
    services.cage.environment.WLR_RENDERER = "pixman";
  };
  testScript = ''
    chromium = "pgrep -x chromium"
    pi.wait_for_unit("cage-tty1.service")
    pi.wait_until_succeeds(chromium)

    with subtest("the clock shows German time"):
        assert "Europe/Berlin" in pi.succeed("readlink /etc/localtime")

    with subtest("a 4K TV shows 1080p, also after it was switched off"):
        randr = (
            "runuser -u kiosk -- env XDG_RUNTIME_DIR=/run/user/$(id -u kiosk)"
            " WAYLAND_DISPLAY=wayland-0 wlr-randr"
        )
        full_hd = f"{randr} | grep current | grep -F 1920x1080"
        pi.wait_until_succeeds(full_hd, timeout=30)
        assert "3840x2160" in pi.succeed(randr), "the TV offers no 4K, so this shows nothing"
        pi.succeed(f"{randr} --output Virtual-1 --mode 3840x2160")
        pi.wait_until_succeeds(full_hd, timeout=30)

    with subtest("the gong is not turned down"):
        pi.wait_until_succeeds(
            "runuser -u kiosk -- env XDG_RUNTIME_DIR=/run/user/$(id -u kiosk)"
            " wpctl get-volume @DEFAULT_AUDIO_SINK@ | grep -F 1.00",
            timeout=60,
        )

    with subtest("the browser comes back after every crash"):
        for _ in range(6):
            pid = pi.succeed(chromium).strip()
            pi.succeed(f"kill -SEGV {pid}")
            pi.wait_until_succeeds(f"{chromium} | grep -vx {pid}", timeout=30)
  '';
}
