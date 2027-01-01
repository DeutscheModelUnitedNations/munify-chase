# What only the SD card image needs, not the display itself (module.nix): kept small and quick to
# build, as NixOS's image is made for installing it on any board.
{ lib, pkgs, ... }:

{
  # Rescue tools, editors and every filesystem's utilities
  disabledModules = [ "profiles/base.nix" ];
  # nixos-rebuild and the like, and the copy of nixpkgs they would build from
  system.disableInstallerTools = true;
  nixpkgs.flake.setFlakeRegistry = false;
  nixpkgs.flake.setNixPath = false;

  # Firmware of the Pi's own WiFi and Bluetooth chips instead of everyone's (840 MiB). A USB WiFi
  # stick needs its firmware added here. `enableAllHardware` stays on: it also picks the drivers
  # the Pi boots with.
  hardware.enableRedistributableFirmware = lib.mkForce false;
  hardware.firmware = [ pkgs.raspberrypiWirelessFirmware ];
  hardware.wirelessRegulatoryDatabase = true;

  # NixOS compresses the root filesystem, unpacks it and compresses the whole image again. Compress
  # once, at the end.
  sdImage.compressImage = false;
  image.extension = lib.mkForce "img.zst";
  sdImage.postBuildCommands = ''
    ${lib.getExe pkgs.buildPackages.zstd} -T$NIX_BUILD_CORES --rm $img
  '';
}
