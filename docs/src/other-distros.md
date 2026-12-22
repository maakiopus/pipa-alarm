# Other distros on pipa

Linux on pipa is not one project. Several distros have ports, each with its own
kernel, images and quirks. This page is a map, mostly gathered from
[rr1111's pipa-linux-wiki](https://rr1111.github.io/pipa-linux-wiki) and the
[ARMtix guide](https://github.com/Neo10e/armtix-xiaomi-pipa). Check the projects
yourself, things go stale fast.

## Actively maintained

| Project | Base | Notes |
| ------- | ---- | ----- |
| [Pocketblue](https://github.com/pocketblue/pocketblue) | Fedora Atomic | Immutable, atomic updates, own wiki, easy flash script, UEFI + GRUB |
| [Fedora by rr1111](https://github.com/rr1111/pipa-fedora-builder-43) | Fedora | Regular Fedora, many flavors, COPR packages |
| [ARMtix by Neo10e](https://github.com/Neo10e/armtix-xiaomi-pipa) | Artix (Arch) | OpenRC, runit, s6 or dinit. No systemd |
| [postmarketOS](https://wiki.postmarketos.org/wiki/Xiaomi_Pad_6_(xiaomi-pipa)) | Alpine | Flexible install with `pmbootstrap`, own wiki |

## Semi-active or stale

| Project | Notes |
| ------- | ----- |
| [pipa-alarm](https://github.com/maakiopus/pipa-alarm) | This project, Arch Linux ARM |
| [Fedora by PipaDB](https://github.com/PipaDB/fedora-xiaomi-pipa) | Older Fedora images |
| [Void by userg0d](https://github.com/userg0d/void-linux-pipa) | Void Linux |
| [Void by adomerle](https://github.com/pipa-mainline/void-pipa) | Original Void port, stale |
| [Fedora by timoxa0](https://github.com/timoxa0/pipa-fedora-builder) | Original Fedora builder, stale |
| [Ubuntu/Fedora by TheMojoMan](https://github.com/TheMojoMan/xiaomi-pipa) | Older images and scripts |

Others you may see mentioned:
[Ultramarine](https://github.com/aymanrgab/ultramarine-pipa),
[EndeavourOS](https://github.com/aymanrgab/endeavouros-pipa),
[pipa-pkgs](https://github.com/thespider2/pipa-pkgs) (multi-distro package
repository).

## Rough comparison

From rr1111's wiki, based on personal experience and research. Take it with a
grain of salt.

| Distro | Beginner friendly | Packages | Stability | Prebuilt images |
| ------ | ----------------- | -------- | --------- | --------------- |
| Pocketblue | 5/5 | 4.5/5 | 5/5 | yes |
| Fedora | 4/5 | 5/5 | 4/5 | yes |
| ARMtix | 2/5 | 3/5 | ? | yes |
| pipa-alarm | 3/5 | 3/5 | ? | yes |
| postmarketOS | 4/5 (systemd) | ? | 2/5 | via pmbootstrap |

## Distro-specific notes

### Fedora

- Kernel updates come through `dnf`, and the updated boot image is flashed to
  the active slot.
- Default credentials in the rr1111 images are `user`/`147147` and
  `root`/`fedora`. Change them.
- Flavors: KDE Plasma, KDE Plasma Mobile, GNOME, TTY. The TTY image has a
  `niri-install` script.
- `widevine-installer` is included.

### ARMtix

- No systemd. Pick OpenRC, runit, s6 or dinit.
- Images are plain rootfs images. You set everything up yourself: `resize2fs`,
  network, keyring.
- Default root password is `armtix`. Change it.
- Kernel updates go through pacman. `touch /boot/.autoflash` enables automatic
  flashing, `/usr/bin/flashkernel.sh` does it manually.
- `artix-archlinux-support` enables Arch/ALARM repos. Mixing repos is risky.
- AURIS is Artix's repo of init scripts, the equivalent of the AUR for
  service files.

### postmarketOS

- Install with `pmbootstrap`; you choose init and desktop.
- Sometimes unstable. Keyboard and pen support has lagged on newer kernels.

## Chats

- <https://t.me/pipa_mainline>
- <https://t.me/xiaomi_pipa>
