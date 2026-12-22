# First boot

## There is no default password

The published images lock the `root` and `alarm` accounts on purpose. You have
to provision one before you can log in, and the only place to do that is the
image file on your computer.

On a Linux machine:

```bash
zstd -d rootfs.img.zst
sudo mkdir -p /mnt/pipa
sudo mount -o loop rootfs.img /mnt/pipa
openssl passwd -6
# type the password twice, copy the hash it prints
sudo sed -i 's|^root:!:|root:<hash>:|' /mnt/pipa/etc/shadow
sudo umount /mnt/pipa
```

Then flash `rootfs.img`.

If you prefer SSH, add a key instead:

```bash
sudo mkdir -p /mnt/pipa/root/.ssh
echo 'ssh-ed25519 AAAA... you@host' | sudo tee /mnt/pipa/root/.ssh/authorized_keys
sudo chmod 700 /mnt/pipa/root/.ssh
sudo chmod 600 /mnt/pipa/root/.ssh/authorized_keys
```

`sshd` is enabled in the image, but you still need a working network.

## Log in

Plug in a USB keyboard (or the Xiaomi keyboard) and boot. You get a getty on
`tty1`. Log in as `root`.

## Grow the filesystem

The image is small. Your partition is not. Do this once:

```bash
resize2fs /dev/disk/by-label/arch_rootfs
df -h /
```

## Network

The image ships `dhcpcd`, not a Wi-Fi manager. The easiest way online:

- a USB-C Ethernet adapter, or
- USB tethering from an Android phone

```bash
dhcpcd
ping -c1 1.1.1.1
```

Then install Wi-Fi tools:

```bash
pacman -Sy iwd
systemctl enable --now iwd
iwctl
```

`pacman -Sy` alone is a partial upgrade. Run a full `pacman -Syu` right after
(see below) before installing anything else. `wpa_supplicant` or NetworkManager
also work.

## Time

pipa's RTC is not writable, so the image uses `swclock-offset`. After the first
network connection, wait about 15 seconds for NTP to set the clock, or set it
by hand. pacman refuses to work with an obviously wrong date.

## Keyring and update

```bash
pacman-key --init
pacman-key --populate archlinuxarm
pacman -Syu
```

If the pipa-alarm repository is not in `/etc/pacman.conf`, add it first. See
[Package repository](packages.md).

## Create your user

```bash
useradd -m -G wheel,video,render,input,audio -s /bin/bash yourname
passwd yourname
pacman -S sudo
visudo   # uncomment: %wheel ALL=(ALL:ALL) ALL
```

## Desktop

The image is a console system. Install what you want, for example:

```bash
pacman -S plasma-meta sddm
# or
pacman -S gnome gnome-extra gdm
```

On a tablet, rotation, the on-screen keyboard and touch-friendly scaling matter.
See [Tips and tricks](tips.md).

## Kernel updates

`pipa-kernel-hooks` rebuilds `boot.img` and flashes it to the active slot when
the kernel changes.

- Default: the hook tells you and does nothing. Flash manually with
  `sudo /usr/bin/flashkernel.sh`.
- Automatic: `sudo touch /boot/.autoflash`
- Force a slot: write `a` or `b` into `/boot/.autoflash`
- Check the active slot: `qbootctl -a`

In dual boot, confirm it writes to the Linux slot and not Android.
