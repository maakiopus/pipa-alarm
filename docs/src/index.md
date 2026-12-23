# Xiaomi Pad 6 (Pipa) **A**rch**L**inux **ARM**

This wiki documents the installation and operation of Arch Linux ARM
(ALARM) on the Xiaomi Pad 6 (codename `pipa`), using the **pipa-alarm**
package repository and its prebuilt images.

The project publishes two kinds of artifacts:

- **Packages** at <https://maakiopus.github.io/pipa-alarm/repo/>
- **Images** on the [releases page](https://github.com/maakiopus/pipa-alarm/releases):
  `boot.img`, `rootfs.img.zst`, and a combined `base.img.zst`

The material is community-maintained and provided without warranty. An
incorrect step can render the device unbootable.

## Status

Everything works on the device, with caveats. See
[Hardware support](hardware.md) for the detailed per-component status.

| Status | Meaning |
|---|---|
| Working | Works without known issues. |
| Usable | Works with limitations or rough edges. |
| Partial | Limited or unreliable. |

Known caveats: DisplayPort output is flaky.

| | |
|---|---|
| Device | Xiaomi Pad 6 (`pipa`, Qualcomm SM8250) |
| Kernel | `linux-pipa` 7.4 |
| Latest image | <span id="latest-image">base-20261222-133307-78</span> |
| Packages | [pipa-alarm repository](https://maakiopus.github.io/pipa-alarm/repo/) |
| Builds | [GitHub Actions](https://github.com/maakiopus/PKGBUILDs-pipa/actions) |

## Downloads

<div class="downloads">
<a href="https://github.com/maakiopus/pipa-alarm/releases">boot.img</a>
<a href="https://github.com/maakiopus/pipa-alarm/releases">rootfs.img.zst</a>
<a href="https://github.com/maakiopus/pipa-alarm/releases">base.img.zst</a>
</div>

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
