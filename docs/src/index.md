# Linux on the Xiaomi Pad 6

This wiki covers running Linux on the Xiaomi Pad 6 (codename `pipa`), with a
focus on **pipa-alarm**, the Arch Linux ARM package repository maintained by
[maakiopus](https://github.com/maakiopus).

The project has two halves:

- **Packages** at <https://maakiopus.github.io/pipa-alarm/repo/> (pacman)
- **Images** on the [releases page](https://github.com/maakiopus/pipa-alarm/releases):
  `boot.img`, `rootfs.img.zst`, and a combined `base.img.zst`

Nothing here is official. The port is community work, there is no warranty,
and a skipped step can brick your tablet.

## Start here

1. [Before you start](basics.md): what you need, what gets wiped
2. [Install](install.md): flash pipa-alarm
3. [First boot](first-boot.md): log in, resize, network, updates
4. [Dual boot](dualboot.md): keep Android next to Linux
5. [Package repository](packages.md): the pacman repo
6. [Hardware status](hardware.md)
7. [Troubleshooting](troubleshooting.md)
8. [Tips and tricks](tips.md)
9. [Other distros on pipa](other-distros.md)
10. [Credits](credits.md)

## Chat

- pipa mainline: <https://t.me/pipa_mainline>
- general pipa: <https://t.me/xiaomi_pipa>

## Editing this wiki

The source lives in `docs/` in the
[pipa-alarm repository](https://github.com/maakiopus/pipa-alarm).
Build it with `mdbook build docs` or `docs/build.sh`; the output goes to
`wiki/`.
