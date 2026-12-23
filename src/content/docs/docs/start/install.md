---
title: Install
description: Install Probable Cities on Windows or Linux, and what to expect the first time it starts.
sidebar: { order: 1 }
---

Every package holds two programs, the sample projects and the third-party notices:

- **`probable-cities`**, the desktop app.
- **`pc`**, the command line. It runs the same graphs without a window.

Get the packages from the [download page](../../../download/).

## Windows

| Package | Choose it to |
|---|---|
| Setup (`.exe`) | Install for yourself. It needs no administrator rights and adds a Start menu shortcut. Putting `pc` on your PATH is optional. |
| MSI (`.msi`) | Install for everyone on a machine. It needs administrator rights and puts `pc` on the system PATH. |
| Portable (`.zip`) | Run without installing. Unzip it anywhere and open `probable-cities.exe`. |

Nothing else needs installing first.

:::caution[Windows will warn you the first time]
The packages aren't signed yet, so SmartScreen shows "Windows protected your PC". Before you go on, [check the download](#check-a-download) against its published checksum. Then choose **More info**, then **Run anyway**.
:::

To install silently:

```powershell
.\ProbableCities-0.4.0-setup.exe /VERYSILENT /SUPPRESSMSGBOXES /NORESTART
msiexec /i ProbableCities-0.4.0-x64.msi /qn
```

## Linux

The Linux package is a `.tar.gz` for 64-bit Intel and AMD machines.

:::caution[0.4.0 needs glibc 2.43 or newer]
Ubuntu 26.04 has it. Ubuntu 24.04 and Debian 13 don't, and the programs stop with ``version `GLIBC_2.43' not found``. Run `ldd --version` to see which version you have.
:::

```sh
tar -xzf ProbableCities-0.4.0-linux-x64.tar.gz
cd ProbableCities-0.4.0-linux-x64
./probable-cities examples/synthetic_city.ron
```

## Check a download

Each release lists the SHA-256 checksum of every file, on the download page and in `SHA256SUMS.txt`. Yours should match:

```powershell
Get-FileHash .\ProbableCities-0.4.0-setup.exe -Algorithm SHA256
```

```sh
sha256sum ProbableCities-0.4.0-linux-x64.tar.gz
```

## Update or remove

Run a newer setup or MSI to upgrade a version installed the same way. Remove either from Windows' **Installed apps**. For the portable packages, delete the folder.

## Where files are kept

| | Windows | Linux |
|---|---|---|
| Settings, crash log, recovery copies | `%APPDATA%\Probable Cities\data` | `~/.local/share/probablecities` |
| Cache of imported files | `%LOCALAPPDATA%\ProbableCities\cache` | `~/.cache/probable-cities` |

You can move, limit or clear the cache in **Edit → Settings**.

Next: [run your first simulation](../first-run/).
