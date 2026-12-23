# pipa-alarm

Pacman repository of Arch Linux ARM packages for the Xiaomi Pad 6 (pipa).

**Website:** <https://alarm.maaki.cc/> - installation guides, hardware status
and troubleshooting.

## Installation

Trust the repository key once:

```bash
curl -fsSLO https://alarm.maaki.cc/repo/pipa-alarm.gpg
sudo pacman-key --add pipa-alarm.gpg
sudo pacman-key --lsign-key EE38C665B60ABB17D5C225E66609F7308409D3AF
```

Add this section to `/etc/pacman.conf`:

```conf
[pipa-alarm]
SigLevel = Required DatabaseRequired
Server = https://alarm.maaki.cc/repo/
```

Then refresh:

```bash
sudo pacman -Syu
```

## Links

- Website and wiki: <https://alarm.maaki.cc/>
- Package repository: <https://alarm.maaki.cc/repo/>
- Package sources, issues and build scripts: <https://github.com/maakiopus/PKGBUILDs-pipa>
- Images and releases: <https://github.com/maakiopus/pipa-alarm/releases>
