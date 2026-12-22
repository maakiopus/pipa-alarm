# Before you start

> **Related articles:** [Install](install.md), [Other distros on pipa](other-distros.md)

You do not need to be a kernel developer. You do need to be comfortable with a
shell, `fastboot`, and the idea that every byte on the tablet can be erased. If
that is not you yet, read the links in [Other distros](other-distros.md) first
and come back.

## What you need

- Xiaomi Pad 6 (`pipa`), bootloader unlocked
- A Linux or macOS computer. Windows works sometimes; fastboot on Windows
  fails in creative ways
- [Android platform-tools](https://developer.android.com/tools/releases/platform-tools)
  (`adb`, `fastboot`)
- A USB-C cable that carries data. Many cables only charge
- A USB keyboard, or the Xiaomi Pad 6 keyboard, for the first boot
- The latest HyperOS fastboot firmware for your exact model
- `boot.img`, `rootfs.img.zst` and `SHA256SUMS` from the
  [latest release](https://github.com/maakiopus/pipa-alarm/releases)

## Which model do you have?

Check the model number on the back.

| Region    | Model number |
| --------- | ------------ |
| Global/EEA | `23043RP34G` |
| China     | `23043RP34C` |
| India     | `23043RP34I` |

Never flash firmware from another region. China and Global images are not
interchangeable, and crossing them can hard-brick the tablet.

## Back up first

Unlocking the bootloader wipes the tablet, and flashing Linux wipes it again.
Copy photos, keys and app data somewhere else before touching anything.

## Unlocking the bootloader

This is the worst part of the process, and it is out of scope here. You need a
Windows machine (or a VM with very reliable USB passthrough), the Mi Unlock
tool, and patience with Xiaomi's waiting period. The
[Bootloader Unlock Wall of Shame](https://github.com/zenfyrdev/bootloader-unlock-wall-of-shame/blob/main/brands/xiaomi/README.md)
tracks the current process.

Two things worth knowing:

- On a China model running HyperOS 2, you may have to roll back to
  HyperOS 1/MIUI with EDL before you can unlock.
- Unlocking wipes the tablet.

## Flash the latest firmware first

Before Linux, flash the newest official HyperOS fastboot ROM for your region.
That gives you a current bootloader and modem firmware. Get it from
[xmfirmwareupdater](https://xmfirmwareupdater.com/archive/miui/pipa) or
[miuirom.org](https://miuirom.org/tablets/xiaomi-pad-6), extract it, put the
tablet in fastboot, and run `./flash_all.sh` (`flash_all.bat` on Windows).

Do **not** run `flash_all_lock.sh`. It re-locks the bootloader.

## Words you will see

- **slot a / slot b**: the bootloader keeps two copies of boot-critical
  partitions. Android normally lives on one slot; Linux can live on the other.
- **`boot_ab` / `boot_b`**: `boot_ab` is a fastboot target that writes both
  `boot_a` and `boot_b`. `boot_b` writes slot B only. The GPT itself has two
  separate boot partitions.
- **`dtbo`**: device tree overlay partition. Linux images usually want it
  empty.
- **`userdata`**: the big data partition. Flashing a rootfs here erases Android.
- **`super`**: dynamic partition that holds system/vendor images.
- **`qbootctl`**: Linux tool to read and set the active slot.

## The one rule

If something goes wrong, do not reboot. Ask in the
[pipa mainline](https://t.me/pipa_mainline) group first. A tablet stuck in
fastboot is usually recoverable. One rebooted after a bad partition write often
is not.
