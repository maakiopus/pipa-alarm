# Hardware support

> **Related articles:** [Troubleshooting](troubleshooting.md), [Other distributions](other-distros.md)

This page summarizes hardware support on pipa. Status depends on the kernel
and firmware, and changes over time. The camera and audio notes
below reflect the current packages in
[PKGBUILDs-pipa](https://github.com/maakiopus/PKGBUILDs-pipa).

## Summary

| Subsystem | Status | Notes |
| --------- | ------ | ----- |
| Display | Working | dual DSI panel |
| Brightness | Working | |
| Touchscreen | Working | |
| GPU | Working | Adreno via Freedreno |
| Hardware video decode | Working | `qcom-va-driver` |
| USB host/client | Working | |
| DP alt mode | Working | video output |
| UFS | Working | |
| Charging | Working | |
| Fast charging | Working | approximately 10 W observed |
| Battery status | Working | |
| Suspend/sleep | Working | |
| Wi-Fi | Working | ath11k |
| Bluetooth | Working | service must be enabled |
| Speakers | Working | four channels, stereo presentation |
| Microphone | Working | top-side microphones |
| Rear camera | Working | usable, limited quality |
| Front camera | Working | usable, limited quality |
| Camera flash | Working | LED and torch |
| Accelerometer | Working | |
| Ambient light | Working | |
| Hall sensor | Working | magnetic cover detection |
| Xiaomi keyboard | Working | NFC does not work |
| Xiaomi pen | Working | including charging |
| Sensors after suspend | Working | handled by `pipa-sensor-restart` |

## Audio

The codec drives four speaker channels (`FL`, `FR`, `RL`, `RR`) over TDM at
48 kHz, 16-bit. The ALSA UCM profile exposes them as a four-channel `Speaker`
device.

The user does not talk to the raw device. WirePlumber renames it to
`Raw Speaker Device (do not use)` and inserts a PipeWire filter chain
(`/usr/share/pipa-audio/pipa-audio.json`) that presents a normal stereo sink
called `Pipa Speakers`. The chain:

- applies a +18 dB gain stage
- runs loudness compensation and a gentle compressor (2:1)
- limits the output
- widens the stereo image with a mid/side stage (side gain +15%)
- includes a Bankstown bass enhancer, currently bypassed
- duplicates left and right onto the four speaker channels

Relevant commits in `PKGBUILDs-pipa`: `3f209f21` (PipeWire DSP chain and
four-channel mapping), `1c2cc1e6` (four-corner routing), `e7d988e7` (mid/side
width), `36d4817e` (gain stage and compressor), `ba47ff4b` (Bankstown
bypassed).

The microphone captures two channels at 44.1 kHz from the top-side microphones.

## Camera

| Component | Status | Notes |
| --------- | ------ | ----- |
| Rear camera | Working | OV13B10, autofocus via CN3927 VCM |
| Front camera | Working | HI846 |
| Flash and torch | Working | PMIC LED, controlled by the app |
| Camera application | Working | `pipa-camera-app` |

Both sensors run through libcamera's software ISP (softISP) on the GPU. The
`libcamera` package carries the softISP autofocus patch, GPU statistics, and
defect pixel correction, which is enabled by default.

`pipa-camera` installs per-sensor tuning files under
`/usr/share/libcamera/ipa/softisp/` (`ov13b10.yaml`, `hi846.yaml`) and the udev
rule for camera permissions. The rear sensor has a calibrated polynomial
lens-shading correction.

`pipa-camera-app` is a GTK4 client with photo and video capture, Off/Auto/On/
Torch flash modes, zoom and manual controls, Fill/Fit viewfinder, and capture
metadata written to the PNG.

Image quality is usable but limited. The softISP path is slower and simpler
than a hardware ISP, low light is noisy, and the front sensor is the weaker of
the two. This is a limitation of the current software stack.

## Connectivity

Wi-Fi uses `ath11k` with the QCA6391 firmware. `bootmac` derives stable
Wi-Fi and Bluetooth MAC addresses from the device serial number.

Bluetooth works after enabling the service:

```bash
sudo systemctl enable --now bluetooth
```

## Power and storage

Charging and battery reporting work. Fast charging has been measured at
approximately 10 W. Suspend and resume work, but the sensor stack can need a
moment or a service restart afterwards. See [Troubleshooting](troubleshooting.md).

## Sensors

The accelerometer, ambient light sensor and hall sensor work through
`hexagonrpcd` and `iio-sensor-proxy`. Around suspend, `pipa-sensors-suspend.service`
stops the sensor bridge and `pipa-sensors-resume.service` restarts it together
with `iio-sensor-proxy`. If the sensors remain unavailable, restart the services
manually.

## Additional sources

- [PKGBUILDs-pipa commit history](https://github.com/maakiopus/PKGBUILDs-pipa)
- [rr1111's pipa-linux-wiki](https://rr1111.github.io/pipa-linux-wiki)
- [ARMtix guide](https://github.com/Neo10e/armtix-xiaomi-pipa)
- [postmarketOS wiki](https://wiki.postmarketos.org/wiki/Xiaomi_Pad_6_(xiaomi-pipa))
