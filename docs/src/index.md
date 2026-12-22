# Xiaomi Pad 6 (Pipa) **A**rch**L**inux **ARM**

This wiki documents the installation and operation of Linux on the Xiaomi Pad 6
(codename `pipa`), with an emphasis on **pipa-alarm**, a
[pacman](https://man.archlinux.org/man/pacman.8) repository of Arch Linux ARM
packages maintained by [maakiopus](https://github.com/maakiopus).

The project publishes two kinds of artifacts:

- **Packages** at <https://maakiopus.github.io/pipa-alarm/repo/>
- **Images** on the [releases page](https://github.com/maakiopus/pipa-alarm/releases):
  `boot.img`, `rootfs.img.zst`, and a combined `base.img.zst`

The material is community-maintained and provided without warranty. An
incorrect step can render the device unbootable.

> **Warning:** Your warranty is now void. I am not responsible for bricked
> devices, dead SD cards, thermonuclear war, or you getting fired because the
> alarm app failed. Do some research before flashing. YOU are choosing to make
> these modifications, and if you point the finger at me for messing up your
> device, I will laugh at you.

## Installation

- [Before you start](basics.md)
- [Installation guide](install.md)
- [Dual boot](dualboot.md)
- [First boot](first-boot.md)

## Maintenance

- [Package repository](packages.md)
- [Hardware support](hardware.md)
- [Troubleshooting](troubleshooting.md)
- [Tips and tricks](tips.md)

## Project

- [Other distributions](other-distros.md)
- [Credits](credits.md)

## Support

- pipa mainline: <https://t.me/pipa_mainline>
- general pipa: <https://t.me/xiaomi_pipa>

## Contributing

The source of this wiki is the `docs/` directory of the
[pipa-alarm repository](https://github.com/maakiopus/pipa-alarm). Build it with
`mdbook build docs` or `docs/build.sh`. The output is written to `wiki/`.
