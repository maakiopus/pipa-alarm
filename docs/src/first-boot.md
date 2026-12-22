# First boot

> **Related articles:** [Install](install.md), [Package repository](packages.md), [Tips and tricks](tips.md)

> **Note:** The published images lock the `root` and `alarm` accounts. There is
> no default password. Provision one before booting.

## There is no default password

You have to set a password before you can log in, and the only place to do that
is the image file on your computer.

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

Once you are online, do the keyring and update steps below before installing
anything else.

If Wi-Fi is your only way online, you have to bootstrap it: `pacman -Sy iwd`,
`systemctl enable --now iwd`, `iwctl`, then run a full `pacman -Syu`
immediately. `wpa_supplicant` or NetworkManager also work.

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

If you bootstrapped Wi-Fi above, you now have `iwd`. Otherwise install it when
you need it:

```bash
pacman -S iwd
systemctl enable --now iwd
```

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
- Check the active slot: `sudo qbootctl -a`

In dual boot, slot A is Android and slot B is Linux. Forcing `a` writes the
Linux boot image over Android's, so only do it deliberately.
