# Package repository

> **Related articles:** [First boot](first-boot.md), [Tips and tricks](tips.md)

The repository: <https://maakiopus.github.io/pipa-alarm/repo/>

Add this to `/etc/pacman.conf`:

```ini
[pipa-alarm]
SigLevel = Optional
Server = https://maakiopus.github.io/pipa-alarm/repo/
```

Then refresh:

```bash
sudo pacman -Syu
```

`-Syu`, not `-Sy`. Syncing only the database and then installing a package is a
partial upgrade, and that is how Arch systems break.

The README uses `SigLevel = Optional`. Treat the repo like any third-party
source: it can change your system.

## What is in it

- `linux-pipa`, `linux-pipa-dev`, `linux-pipa-headers`: kernels and headers
- `linux-firmware-pipa-*`: pipa firmware for adreno, adsp, cdsp, awinic,
  nuvolta, novatek, hexagonfs, slpi and venus
- `device-xiaomi-pipa`: device configuration (ALSA UCM, wireplumber, udev
  rules, sensor services)
- `pipa-kernel-hooks`: pacman hook and `flashkernel.sh`
- `mkbootimg-pipa`, `qbootctl`: boot image and slot tools
- `bootmac`: Wi-Fi and Bluetooth MAC address handling
- `swclock-offset`: software clock, since pipa's RTC is not writable
- `hexagonrpcd`, `iio-sensor-proxy`: sensor/DSP stack
- audio: `pipewire` and its subpackages, `alsa-card-profiles`,
  `gst-plugin-pipewire`
- camera: `pipa-camera`, `pipewire-libcamera`
- `pipa-orientation`, `pipa-speakersafetyd`
- `qcom-va-driver`: hardware video decode
- `bankstown`
- `widevine`, `box64`, `mangohud-git`, `llvm-mingw`

Something missing or stale? Open an issue on
[pipa-alarm](https://github.com/maakiopus/pipa-alarm) or send a PR to
[PKGBUILDs-pipa](https://github.com/maakiopus/PKGBUILDs-pipa).
