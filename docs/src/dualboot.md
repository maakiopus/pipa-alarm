# Dual boot

> **Related articles:** [Installation guide](install.md), [Troubleshooting](troubleshooting.md)

This guide uses the recommended layout: Android on slot A and Linux on slot B.
Either system can be selected at boot. If your slots are swapped, adjust the
slot letters in the commands below.

> **Warning:** Repartitioning erases all data on the device. Back up first. If a
> command fails, stop and ask in
> [pipa mainline](https://t.me/pipa_mainline). Do not reboot to see what
> happens.

## Requirements

- Xiaomi Pad 6 with an unlocked bootloader
- Computer with `adb` and `fastboot`
- USB-C data cable
- TWRP image for pipa and aarch64 `parted` (see [Downloads](basics.md#downloads))
- The pipa-alarm `boot.img` and `rootfs.img`
- The stock fastboot ROM for the device region, in case recovery is needed

## Slots

- Slot A: Android
- Slot B: Linux

Switching slots:

- From Android (root): [Boot Control](https://github.com/capntrips/BootControl)
- From Linux: `sudo qbootctl -s a` (or `b`)
- From fastboot on another machine: `fastboot set_active a` (safest, but
  requires a second device)
- GUI: [QbootControl](https://github.com/khairul169/qbootctrl-gui)

> **Warning:** `qbootctl` and the GUI have bricked devices by corrupting the
> GPT. Prefer `fastboot set_active`, and keep the stock ROM available before
> switching.

Disable Android OTA updates. Android writes updates to the inactive slot,
which is where Linux resides.

## 1. Prepare Android

1. Enable USB debugging.
2. Reboot to the bootloader: **Volume Down + Power**.
3. Verify that the device is detected:

```bash
fastboot devices
```

## 2. Repartition

Run the commands one at a time, in order.

### Boot TWRP temporarily

```bash
fastboot boot boot-rmux.img
```

Use the actual filename of the TWRP image.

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

The prompt changes to `(parted)`.

### Inspect the layout

```text
print
```

Locate the partition named `userdata`. On a stock pipa it is usually the last
partition, often number 34, and it ends near the total disk size.

Example:

```text
Number  Start   End     Size    File system  Name      Flags
...
34      11.1GB  253GB   242GB             userdata
```

If `userdata` ends well before the disk size, the device has been
repartitioned before. Stop and verify the layout before changing anything.

### Delete and recreate the partitions

The following example assumes `userdata` is partition 34.

```text
rm 34
```

Answer `yes` to the in-use warning, then `ignore` when parted reports that the
kernel could not be informed of the change. Verify that the correct partition
is being deleted first.

Choose a split point. It is used twice: as the end of Android's `userdata` and
as the start of the Linux partition.

- `173GB` leaves Linux approximately 80GB
- `153GB` leaves Linux approximately 100GB

```text
mkpart userdata ext4 11.1GB 153GB
mkpart linux ext4 153GB 253GB
```

Run the commands one at a time and check the values before pressing Enter.
Overlapping partitions can erase Android or make the device unbootable.

Result:

```text
Number  Start   End     Size    File system  Name
34      11.1GB  153GB   142GB   ext4
35      153GB   253GB   100GB   ext4
```

### Name the partitions

```text
name 34 userdata
name 35 linux
```

Fastboot locates partitions by name, so the names matter.

### Exit

```text
quit
exit
adb reboot
```

Boot Android once to confirm that the new layout works before installing
Linux.

## 3. Install Linux

Power off, then hold **Volume Down + Power**.

```bash
fastboot flash boot_b boot.img
fastboot flash linux rootfs.img
fastboot erase dtbo_b
fastboot set_active b
fastboot reboot
```

`linux` is the partition name chosen above. If a different name was used,
substitute it.

`set_active b` is required. Flashing `boot_b` does not change which slot the
bootloader starts.

After the reboot the device boots Linux. Continue with
[First boot](first-boot.md).

## 4. Restore Android

To return to the stock layout:

1. Download and extract the fastboot ROM.
2. Open its `images/` directory. It contains `gpt_both0.bin`, the partition
   table for the main LUN (`sda`).
3. Restore the GPT:

```bash
fastboot flash partition:0 gpt_both0.bin
```

4. Wipe userdata so that Android does not bootloop on encryption:

```bash
fastboot -w
```

5. Run `flash_all.sh` (`flash_all.bat` on Windows) from the ROM directory.

This also restores the stock partition table, which is required before
re-locking the bootloader.

## Recovering a corrupted GPT after switching slots

`qbootctl` can corrupt the GPT and leave the device in a fastboot loop. It can
usually be repaired without EDL:

1. Download and extract the fastboot stock ROM.
2. Open `images/` and locate `gpt_both4.bin`. This is the boot LUN's GPT, a
   different disk from `gpt_both0.bin`.
3. Flash it:

```bash
fastboot flash partition:4 gpt_both4.bin
```

For deeper recovery, use the Qualcomm EDL tools at
[bkerler/edl](https://github.com/bkerler/edl). The pipa firehose loader is
device-specific, and EDL may require an authorized Xiaomi service account.
