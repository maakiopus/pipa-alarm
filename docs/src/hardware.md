# Hardware support

> **Related articles:** [Troubleshooting](troubleshooting.md), [Other distributions](other-distros.md)

This page summarizes hardware support on pipa. Status depends on the kernel
and firmware, and changes over time. The camera and audio notes below reflect
the current packages in
[PKGBUILDs-pipa](https://github.com/maakiopus/PKGBUILDs-pipa).

The Notes column lists the kernel driver and its build type from the current
pipa kernel configuration: `=y` is built into the kernel, `=m` is a loadable
module. SM8250 SoC support is upstream in the mainline kernel. Pipa-specific
pieces, such as the device tree, panel driver and sensor glue, live in the
[pipa-mainline](https://github.com/pipa-mainline/linux) tree.

## Summary

| Subsystem | Status | Notes |
| --------- | ------ | ----- |
| Display | Working | `drm_msm` built-in (`CONFIG_DRM_MSM=y`, MDSS/DPU/DSI 7nm PHY) drives the dual-DSI panel; panel driver `DRM_PANEL_NOVATEK_NT36532_PIPA=y` |
| Brightness | Working | panel backlight through the DRM stack |
| Touchscreen and pen | Working | `nt36523-spi` built-in (`CONFIG_TOUCHSCREEN_NT36523_SPI=y`); the pen uses the same controller |
| GPU | Working | Adreno 650 through `drm_msm`/Freedreno (`CONFIG_DRM_MSM=y`) |
| Hardware video decode | Working | Venus firmware with the `qcom-va-driver` userspace driver |
| USB host/client | Working | `dwc3-qcom` plus QMP and QUSB2 PHYs, built-in |
| DP alt mode | Partial | `DRM_MSM_DP=y` with the QMP combo PHY; output is flaky |
| UFS | Working | `ufs_qcom` with the QMP UFS PHY, built-in |
| Charging | Working | `pmic_glink` and the `qcom_smb5` charger, built-in |
| Fast charging | Working | approximately 10 W observed |
| Battery status | Working | `qcom_battmgr` and the fuel gauge, built-in |
| Suspend/sleep | Working | `CONFIG_SUSPEND=y`, s2idle |
| Wi-Fi | Working | `ath11k_pci`/`ath11k` modules (`CONFIG_ATH11K_PCI=m`); QCA6391 firmware from the pipa firmware packages |
| Bluetooth | Working | `btqca` and `hci_uart` modules (`CONFIG_BT_QCA=m`, `CONFIG_BT_HCIUART=m`); service must be enabled |
| Speakers | Working | SM8250 sound card (`CONFIG_SND_SOC_SM8250=y`) with LPASS/QDSP6 built-in and codec/amplifier modules; UCM plus PipeWire DSP chain |
| Microphone | Working | top-side microphones through the same sound card |
| Rear camera | Working | `qcom_camss` and `i2c_qcom_cci` modules, `ov13b10` sensor module, libcamera softISP, CN3927 VCM autofocus; usable, limited quality |
| Front camera | Working | `hi846` sensor module through the same CAMSS path; usable, limited quality |
| Camera flash | Working | PMIC `white:flash` LED, udev rule sets group access |
| Accelerometer | Working | SSC sensors through ADSP (`qcom_q6v5_adsp` module) and `iio-sensor-proxy` |
| Ambient light | Working | same sensor stack |
| Hall sensor | Working | magnetic cover detection |
| Xiaomi keyboard | Working | USB HID; NFC does not work |
| Xiaomi pen | Working | through the touch controller, including charging |
| Sensors after suspend | Working | `pipa-sensors-suspend.service` stops the bridge; `pipa-sensors-resume.service` restarts it and `iio-sensor-proxy` |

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

Both sensors run through libcamera's software ISP (softISP) on the GPU. The
kernel side is the Qualcomm CAMSS and CCI pair (`CONFIG_VIDEO_QCOM_CAMSS=m`,
`CONFIG_I2C_QCOM_CCI=m`) with the OV13B10 and HI846 sensor drivers as modules.
The `libcamera` package carries the softISP autofocus patch, GPU statistics,
and defect pixel correction, which is enabled by default.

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

Charging and battery reporting work through the PMIC glink stack. Fast
charging has been measured at approximately 10 W. Suspend and resume work, but
the sensor stack can need a moment afterwards. See
[Troubleshooting](troubleshooting.md).

## Sensors

The accelerometer, ambient light sensor and hall sensor work through
`hexagonrpcd` and `iio-sensor-proxy`. Around suspend,
`pipa-sensors-suspend.service` stops the sensor bridge and
`pipa-sensors-resume.service` restarts it together with `iio-sensor-proxy`. If
the sensors remain unavailable, restart the services manually.

## Additional sources

- [PKGBUILDs-pipa commit history](https://github.com/maakiopus/PKGBUILDs-pipa)
- [rr1111's pipa-linux-wiki](https://rr1111.github.io/pipa-linux-wiki)
- [ARMtix guide](https://github.com/Neo10e/armtix-xiaomi-pipa)
- [postmarketOS wiki](https://wiki.postmarketos.org/wiki/Xiaomi_Pad_6_(xiaomi-pipa))
