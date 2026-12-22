# Install

> **Related articles:** [Before you start](basics.md), [Dual boot](dualboot.md), [First boot](first-boot.md), [Troubleshooting](troubleshooting.md)

## 1. Download the images

Take `boot.img`, `rootfs.img.zst`, `SHA256SUMS` and optionally `base.img.zst`
from the [latest base release](https://github.com/maakiopus/pipa-alarm/releases).

Verify them, then decompress:

```bash
sha256sum -c --ignore-missing SHA256SUMS
zstd -d rootfs.img.zst
```

`--ignore-missing` keeps the check passing when you skip the optional
`base.img.zst`.

`base.img.zst` is a combined GPT image (boot + rootfs). It is for tools that
want a disk image.

> **Warning:** Never flash `base.img` over a running device. Flash the boot and
> rootfs images to their own partitions.

## 2. Pick single or dual boot

- **Single boot**: Linux replaces Android. Simplest option, and the right one
  for a tablet that is dedicated to Linux.
- **Dual boot**: Android stays on slot A, Linux goes to slot B. More steps, see
  [Dual boot](dualboot.md).

## 3. Boot into fastboot

Power off. Hold **Volume Down + Power** until the fastboot screen appears, then
check the cable:

```bash
fastboot devices
```

No output means a driver, cable or port problem. Fix that before continuing.

## 4. Flash (single boot)

```bash
fastboot flash boot_ab boot.img
fastboot flash userdata rootfs.img
fastboot erase dtbo
fastboot reboot
```

If fastboot rejects `dtbo`, use `fastboot erase dtbo_ab`.

`boot_ab` writes both boot slots, so for a single-boot install the active slot
does not matter.

First boot takes a while. You will land on a console, not a desktop.

> **Note:** You cannot log in until you have provisioned an account. Read
> [First boot](first-boot.md) before you flash.

## What is in the image

Arch Linux ARM plus the pipa packages from this repository: kernel, firmware,
device configuration, audio, camera and sensor stack. It is a base system.
Bring your own desktop.

## If it does not boot

- Did you flash `rootfs.img` and not the `.zst`?
- Did you erase `dtbo`?
- Re-flash `boot.img` to the slot you actually boot from (`boot_ab` for single
  boot, `boot_b` for the Android/Linux split).
- Windows fastboot errors such as `std::bad_alloc`: update platform-tools, run
  from a short path like `C:\platform-tools`, and try Linux, WSL or a live USB.
- Still stuck? [Troubleshooting](troubleshooting.md) has the unbrick steps.
