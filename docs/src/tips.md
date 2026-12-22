# Tips and tricks

> **Related articles:** [Hardware status](hardware.md), [Troubleshooting](troubleshooting.md), [Package repository](packages.md)

## zram instead of swapping to UFS

Compressed RAM swap is faster than the internal storage and saves its write
cycles. Useful on a 6 or 8 GB tablet.

On pipa-alarm (systemd), use `zram-generator`:

```bash
sudo pacman -S zram-generator
```

`/etc/systemd/zram-generator.conf`:

```ini
[zram0]
zram-size = ram / 2
compression-algorithm = zstd
```

Then `sudo systemctl daemon-reload && sudo systemctl start systemd-zram-setup@zram0`.
Check with `zramctl`.

On ARMtix (OpenRC, runit, s6, dinit) the guide uses `zramen` instead. See the
[ARMtix guide](https://github.com/Neo10e/armtix-xiaomi-pipa/blob/main/guide/tips-and-tricks.md).

## Desktop rotation and touch

KDE Plasma: apply rotation to the login screen in Settings, Login Screen, Apply
Plasma Settings.

GNOME extensions that make a tablet usable:

- [Screen Rotation](https://github.com/shyzus/gnome-shell-extension-screen-autorotate)
  for auto-rotate or a manual toggle
- [GJS OSK](https://github.com/Vishram1123/gjs-osk) for a usable on-screen
  keyboard (remove it if your Enter key gets stuck)
- [TouchUP](https://github.com/mityax/gnome-extension-touchup) for touch-friendly
  shell elements

## Power and session

`loginctl` handles sessions and power without root:

```bash
loginctl suspend
loginctl reboot
loginctl poweroff
```

Keep user services alive after logout:

```bash
loginctl enable-linger $USER
```

Add your user to the `power` group if power commands are refused.

## Run a script on suspend

Put an executable script in `/usr/lib/systemd/system-sleep/`:

```sh
#!/bin/sh
case $1/$2 in
  pre/*)  echo "Going to $2..." ;;
  post/*) echo "Waking up from $2..." ;;
esac
```

## Widevine for Firefox/Chromium

Install the `widevine` package from this repo. It sets up the CDM for Firefox
and Chromium-based browsers. On distros that ship Asahi's installer, running
[widevine-installer](https://github.com/AsahiLinux/widevine-installer) is an
alternative. Neither method works for Flatpak browsers.

## Dual boot slot switching

- Linux to Android: `sudo qbootctl -s a`
- Android to Linux: [Boot Control](https://github.com/capntrips/BootControl)
  app (root) or `fastboot set_active b` from another machine
- Check: `sudo qbootctl -a`

Switching slots with `qbootctl` has bricked devices before. Double-check the
slot before pressing Enter, and keep the stock ROM around.

## x86 software

`box64` and `mangohud-git` are in the repo. Steam on aarch64 is a separate rabbit
hole; see the Fedora wiki and community chats.

## More

[rr1111's pipa-linux-wiki](https://rr1111.github.io/pipa-linux-wiki) has more
general pipa tips, and the
[Arch Wiki](https://wiki.archlinux.org/) covers anything Arch-specific.
