# First boot

> **Related articles:** [Installation guide](install.md), [Package repository](packages.md), [Tips and tricks](tips.md)

> **Note:** The published images lock the `root` and `alarm` accounts. There is
> no default password. An account must be provisioned before booting.

## Provision an account

The password has to be set in the image file on the computer, before it is
flashed.

On a Linux machine:

```bash
zstd -d rootfs.img.zst
sudo mkdir -p /mnt/pipa
sudo mount -o loop rootfs.img /mnt/pipa
openssl passwd -6
# type the password twice, copy the printed hash
sudo sed -i 's|^root:!:|root:<hash>:|' /mnt/pipa/etc/shadow
sudo umount /mnt/pipa
```

Then flash `rootfs.img`.

Alternatively, add an SSH key:

```bash
sudo mkdir -p /mnt/pipa/root/.ssh
echo 'ssh-ed25519 AAAA... you@host' | sudo tee /mnt/pipa/root/.ssh/authorized_keys
sudo chmod 700 /mnt/pipa/root/.ssh
sudo chmod 600 /mnt/pipa/root/.ssh/authorized_keys
```

`sshd` is enabled in the image, but SSH still requires a working network.

## Log in

Connect a USB keyboard (or the Xiaomi keyboard) and boot. A getty is started on
`tty1`. Log in as `root`.

## Grow the root filesystem

The image is smaller than the partition. Resize it once:

```bash
resize2fs /dev/disk/by-label/arch_rootfs
df -h /
```

## Network

The image includes `dhcpcd` but no Wi-Fi manager. The simplest way to get
online is:

- a USB-C Ethernet adapter, or
- USB tethering from an Android phone

```bash
dhcpcd
ping -c1 1.1.1.1
```

Complete the keyring and update steps below first.

> **Note:** A Wi-Fi-only device cannot get online before a Wi-Fi manager is
> installed: the image contains neither `iwd` nor `wpa_supplicant`. Use an
> adapter or tethering for the first connection.

### NetworkManager

For a permanent setup, NetworkManager with the `nmtui` interface is the easiest
option:

```bash
pacman -S networkmanager wpa_supplicant
systemctl disable --now dhcpcd
systemctl enable --now NetworkManager
nmtui
```

`nmtui` provides menus for activating connections, joining Wi-Fi and editing
profiles. `nmcli` is the scriptable equivalent. `iwd` is a lighter alternative
(`iwctl`).

## Time

pipa's RTC is not writable, so the image uses `swclock-offset`. After the first
network connection, wait approximately 15 seconds for NTP to set the clock.

To set the clock manually:

```bash
sudo timedatectl set-ntp false
sudo timedatectl set-time 'YYYY-MM-DD HH:MM:SS'
sudo timedatectl set-ntp true
```

`timedatectl` shows the current time, time zone and NTP state. pacman rejects an
obviously incorrect date.

## Keyring and update

```bash
pacman-key --init
pacman-key --populate archlinuxarm
pacman -Syu
```

The base image already includes the pipa-alarm repository. Verify it:

```bash
grep -A2 '\[pipa-alarm\]' /etc/pacman.conf
```

The `Server` must be `https://maakiopus.github.io/pipa-alarm/repo/`. Older
images may point at a local `file://` path; replace it as described in
[Package repository](packages.md).

## Create a user

```bash
useradd -m -G wheel,video,render,input,audio -s /bin/bash yourname
passwd yourname
pacman -S sudo
visudo   # uncomment: %wheel ALL=(ALL:ALL) ALL
```

## Desktop environment

The image is a console system. Install a desktop environment if desired, for
example:

```bash
pacman -S plasma-meta sddm
# or
pacman -S gnome gnome-extra gdm
```

On a tablet, display rotation, the on-screen keyboard and touch-friendly
scaling are relevant. See [Tips and tricks](tips.md).

## Kernel updates

`pipa-kernel-hooks` rebuilds `boot.img` and writes it to the active slot when
the kernel changes.

- Default: the hook reports the change and takes no action. Flash manually
  with `sudo /usr/bin/flashkernel.sh`.
- Automatic: `sudo touch /boot/.autoflash`
- Force a slot: write `a` or `b` into `/boot/.autoflash`
- Check the active slot: `sudo qbootctl -a`

In a dual-boot configuration, slot A is Android and slot B is Linux. Forcing
`a` writes the Linux boot image over Android's, so do it deliberately.
