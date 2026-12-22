# Troubleshooting

> **Related articles:** [Hardware status](hardware.md), [Dual boot](dualboot.md), [Tips and tricks](tips.md)

Fix the simple thing first: boot a current kernel, update your packages, and
check `dmesg`.

## Sensors stop working after suspend

The sensor bridge gets confused around suspend/resume. pipa-alarm ships
`pipa-sensor-restart` as a system-sleep hook, which handles this. If it still
breaks, restart the services in this order:

```bash
sudo systemctl restart iio-sensor-proxy
sudo systemctl restart hexagonrpcd-sdsp
sudo systemctl restart iio-sensor-proxy
```

Watch the values change:

```bash
monitor-sensor
```

## Audio does not work

- Check that `pipewire` and `wireplumber` are running for your user.
- `pipa-speakersafetyd` protects the speakers. Do not disable it to "get more
  volume".
- Check the ALSA UCM profile: the device config package ships
  `Xiaomi Pad 6.conf`.
- `alsamixer` and `pavucontrol` show what is actually routed.

## Bluetooth does not work

Make sure `bluez`, `bluez-utils` and `bootmac` are installed and `bluetooth`
is enabled:

```bash
sudo systemctl enable --now bluetooth
bluetoothctl
```

A `bluez` update has broken Bluetooth on pipa before. Rolling back to an older
version can help.

## Netflix/Spotify and other DRM services fail

The Widevine CDM is missing for ARM64 Linux. Install it with
[Asahi Linux' widevine-installer](https://github.com/AsahiLinux/widevine-installer)
or the `widevine` package from this repo. It only works for Firefox and
Chromium-based browsers installed as system packages, not Flatpaks.

## GNOME Night Light does nothing

There is no color profile for the panel, so the night light has nothing to
shift. This is a known GNOME limitation on pipa, not a broken setting.

## Performance feels bad, no power profiles

Install `tuned` and `tuned-ppd`.

## GTK/libadwaita apps glitch on new kernels

Known GTK/GSK issue on kernels newer than 6.19. Force the legacy renderer:

```bash
echo "GSK_RENDERER=gl" | sudo tee -a /etc/environment
```

See the [postmarketOS wiki](https://wiki.postmarketos.org/wiki/Xiaomi_Pad_6_(xiaomi-pipa)#GTK_apps_flicker).

## Docker complains about iptables

Mostly on Fedora:

```bash
sudo alternatives --set iptables /usr/bin/iptables-nft
sudo systemctl restart docker
```

## Fastboot crashes on Windows

`libc++abi: terminating due to uncaught exception ... std::bad_alloc` is a
known platform-tools problem on Windows.

- Use the latest [platform-tools](https://developer.android.com/tools/releases/platform-tools)
  from a short path like `C:\platform-tools`
- Open the terminal as administrator
- Try WSL, a Linux VM, or a Linux live USB
- Or use a tool like Uotan Toolbox or web fastboot

## The tablet is stuck in fastboot

You can usually recover without EDL.

1. Download the fastboot stock ROM for pipa.
2. Extract it and open `images/`.
3. Find `gpt_both4.bin` for a broken boot-LUN GPT, or `gpt_both0.bin` to go back to the stock main-LUN table. They are different disks.
4. In fastboot:

```bash
fastboot flash partition:4 gpt_both4.bin
```

or, for a full GPT restore:

```bash
fastboot flash partition:0 gpt_both0.bin
fastboot -w
```

Then flash the stock ROM with `flash_all.sh` and boot Android once before
trying Linux again.

If that fails, try EDL. See rmuxnet's
[EDL guide](https://github.com/PipaDB/Info/blob/main/edl.md).

## Nothing helps

Ask in [pipa mainline](https://t.me/pipa_mainline) or
[xiaomi_pipa](https://t.me/xiaomi_pipa). Include the model number, what you
flashed, the exact command that failed, and the error text.
