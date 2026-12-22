# Dual boot

> **Related articles:** [Install](install.md), [Troubleshooting](troubleshooting.md)

Keep Android on slot A and Linux on slot B. You can switch between them from
either side.

> **Warning:** everything on the tablet gets erased during repartitioning. Back
> up first. If a command fails, stop and ask in
> [pipa mainline](https://t.me/pipa_mainline). Do not reboot "to see what
> happens".

## What you need

- Unlocked Xiaomi Pad 6
- Computer with `adb` and `fastboot`
- USB-C data cable
- A TWRP image that boots on pipa, for example
  [this one](https://t.me/pipa_mainline/27559)
- `parted` for aarch64, for example [this build](https://t.me/pipa_mainline/27563)
- The pipa-alarm `boot.img` and `rootfs.img`
- The stock fastboot ROM for your region, in case you need to start over

## How slots work

- Slot A: Android
- Slot B: Linux

Switching slots:

- From Android (root): the [Boot Control](https://github.com/capntrips/BootControl)
  app
- From Linux: `sudo qbootctl -s a` (or `b`)
- From fastboot on another machine: `fastboot set_active a` (safest, but needs a
  second device)
- GUI: [QbootControl](https://github.com/khairul169/qbootctrl-gui)

> **Warning:** `qbootctl` and the GUI have bricked devices by corrupting the
> GPT. Prefer `fastboot set_active`, and keep the stock ROM on hand before
> switching.

Turn off Android OTA updates. Android will happily write an update to the
inactive slot, which is where Linux lives.

## 1. Prepare Android

1. Enable USB debugging.
2. Reboot to bootloader: **Volume Down + Power**.
3. Check the device: `fastboot devices`.

## 2. Repartition

### Boot TWRP temporarily

```bash
fastboot boot boot-rmux.img
```

Use the actual name of your TWRP file.

### Push parted

```bash
adb push parted /tmp/parted
adb shell
```

Inside the shell:

```bash
chmod +x /tmp/parted
/tmp/parted /dev/block/sda
```

You should get a `(parted)` prompt.

### Inspect the layout

```text
print
```

Look for the partition named `userdata`. On a stock pipa it is usually the last
one, often number 34, and it ends near the total disk size.

Example:

```text
Number  Start   End     Size    File system  Name      Flags
...
34      11.1GB  253GB   242GB             userdata
```

If `userdata` ends much earlier than the disk size, the tablet was
repartitioned before. Stop and double-check before changing anything.

### Delete and recreate

This example assumes `userdata` is partition 34.

```text
rm 34
```

Answer `yes` to the in-use warning, then `ignore` when parted says it could not
tell the kernel about the change. Read the warning first and make sure you are
deleting the right partition.

Now create two partitions. Pick a split point, used twice: as the end of
Android's `userdata` and the start of Linux.

- `173GB` leaves Linux about 80GB
- `153GB` leaves Linux about 100GB

```text
mkpart userdata ext4 11.1GB 153GB
mkpart linux ext4 153GB 253GB
```

Run these one at a time and check the numbers before pressing Enter. Overlapping
partitions can erase Android or make the tablet unbootable.

Result:

```text
Number  Start   End     Size    File system  Name
34      11.1GB  153GB   142GB   ext4
35      153GB   253GB   100GB   ext4
```

### Name them

```text
name 34 userdata
name 35 linux
```

The names matter: fastboot finds partitions by name.

### Finish

```text
quit
exit
adb reboot
```

Boot Android once to confirm the new layout still works before flashing Linux.

## 3. Install Linux

Power off, then **Volume Down + Power**.

```bash
fastboot flash boot_b boot.img
fastboot flash linux rootfs.img
fastboot erase dtbo_b
fastboot set_active b
fastboot reboot
```

`linux` is the partition name from above. If you named it something else, use
that name.

`set_active b` is not optional. Flashing `boot_b` does not change which slot the
bootloader boots, so without it the tablet goes back to Android.

After the reboot the tablet should boot Linux. Check [First boot](first-boot.md)
for the login, filesystem resize and network steps.

## 4. Restore Android or remove Linux

If you want your stock layout back:

1. Download and extract the fastboot ROM.
2. Go to its `images/` folder. It contains `gpt_both0.bin`, the partition table for the main LUN (`sda`).
3. Restore the GPT:

```bash
fastboot flash partition:0 gpt_both0.bin
```

4. Wipe userdata so Android does not bootloop on encryption:

```bash
fastboot -w
```

5. Run `flash_all.sh` (`flash_all.bat` on Windows) from the ROM folder.

That also gives you a clean path to re-locking the bootloader, which needs a
stock partition table anyway.

## If switching slots bricks it

`qbootctl` (and the GUI) can corrupt the GPT table and leave the tablet in a
fastboot loop. You can usually fix it without EDL:

1. Get the fastboot stock ROM and extract it.
2. In `images/`, find `gpt_both4.bin`. That is the boot LUN's GPT, a different disk from `gpt_both0.bin`.
3. In fastboot: `fastboot flash partition:4 gpt_both4.bin`

For deeper recovery, see rmuxnet's
[EDL guide](https://github.com/PipaDB/Info/blob/main/edl.md).
