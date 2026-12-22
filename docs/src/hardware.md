# Hardware status

> **Related articles:** [Troubleshooting](troubleshooting.md), [Other distros on pipa](other-distros.md)

Snapshot of what works on pipa with recent kernels. The exact status depends on
your kernel, firmware and distro, and it changes often. Check the release notes
of whatever you install.

| Feature | Status | Notes |
| ------- | ------ | ----- |
| Display | works | dual DSI panel |
| Brightness | works | |
| Touchscreen | works | |
| GPU | works | Freedreno/Adreno |
| USB host/client | works | |
| DP alt mode | works | video output |
| UFS | works | |
| Charging | works | |
| Fast charging | works | around 10 W observed |
| Battery status | works | |
| Wi-Fi | works | |
| Bluetooth | works | service must be enabled |
| Speakers | works | |
| Microphone | works | |
| Suspend/sleep | works | |
| Hall sensor | works | magnetic cover detection |
| Xiaomi keyboard | works | NFC does not |
| Xiaomi pen | works | including charging |
| Camera flash | works | |
| Back camera | partial | poor quality |
| Front camera | does not work | |
| Accelerometer | works | |
| Ambient light | works | |
| Sensors after suspend | partial | can take time to come back, sometimes need a service restart |

Legend: works, partial, does not work.

Sources: [rr1111's pipa-linux-wiki](https://rr1111.github.io/pipa-linux-wiki),
the [ARMtix guide](https://github.com/Neo10e/armtix-xiaomi-pipa) and the
[postmarketOS wiki](https://wiki.postmarketos.org/wiki/Xiaomi_Pad_6_(xiaomi-pipa)).
Take it with a grain of salt, and test on your own device.
