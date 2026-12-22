# pipa-alarm

Pacman repository of Arch Linux ARM packages for the Xiaomi Pad 6 (pipa).

## Installation

Add this section to `/etc/pacman.conf`:

```conf
[pipa-alarm]
SigLevel = Optional
Server = https://maakiopus.github.io/pipa-alarm/repo/
```

Then refresh the package database:

```sh
sudo pacman -Sy
```

## Wiki

Install guides, hardware status and troubleshooting:
<https://maakiopus.github.io/pipa-alarm/wiki/>
