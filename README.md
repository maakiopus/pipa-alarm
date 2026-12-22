# pipa-alarm

Pacman repository of Arch Linux ARM packages for the Xiaomi Pad 6 (pipa).

**Documentation:** installation guides, hardware status and troubleshooting are
in the [wiki](https://maakiopus.github.io/pipa-alarm/wiki/).

## Installation

Add this section to `/etc/pacman.conf`:

```conf
[pipa-alarm]
SigLevel = Optional
Server = https://maakiopus.github.io/pipa-alarm/repo/
```

Then refresh:

```bash
sudo pacman -Syu
```
