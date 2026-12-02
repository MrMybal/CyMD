---
id: installation
title: Installation and updates
description: Choose a package and update the desktop application.
section: Start here
parent: overview
order: 5
previous: overview
next: example
revision: 7
---

## Choose a package {#packages}

CyMD 0.1.9 provides Windows x64 and Linux x64 packages. Download them from [GitHub Releases](https://github.com/MrMybal/CyMD/releases/tag/v0.1.9).

| System | Install | Portable |
| --- | --- | --- |
| Windows x64 | `CyMD-0.1.9-win-x64-setup.exe` | `CyMD-0.1.9-win-x64-portable.zip` |
| Linux x64 | `CyMD-0.1.9-linux-x64-setup.run` or `CyMD-0.1.9-linux-x64.deb` | `CyMD-0.1.9-linux-x64-portable.zip` |

Windows: run the setup, or extract the entire portable ZIP and start **CyMD.exe**. Linux: make the .run executable (`chmod +x CyMD-*-setup.run`) and run it, or install the downloaded .deb with your package manager. For the portable ZIP, extract it fully and start **cymd**. Keep the whole folder, including `_cyinstall/`. Linux requires the desktop libraries listed by the .deb; on systems restricting unprivileged user namespaces, an administrator may need to configure a scoped Electron/AppArmor policy. Do not disable the system sandbox globally.

There is no locally built macOS package for 0.1.9. macOS remains a source-build target. Windows packages have no Authenticode signature. Android is not supported.

## Updates {#updates}

Installed and portable Windows/Linux copies use **Help → Check for updates** and their own `_cyinstall/` engine. Automatic checking starts about 15 seconds after initialization and respects its interval. The CyInstaller window shows notes, downloads, verification and installation. **Later** leaves CyMD running. A .deb installation downloads a verified .deb from GitHub and delegates local installation to APT; no publisher APT repository is added.

This release explicitly uses **GitHub mode**: GitHub HTTPS and SHA-256 checks, **without a cryptographic release signature** or an embedded GitHub token. The public application repository provides the update assets. A failed check is an error, not proof that the application is up to date.

Save your work when asked to close. Normal save/cancel prompts remain active. CyMD confirms a successful startup after updating; repeated unconfirmed starts can offer rollback. Rollback is available when a previous version was retained by a successful update. Documents and the declared user-data folders are preserved.

Portable copies store settings in **UserData/config**, browser cache in **UserData/cache**, and logs in **UserData/logs**. Move or back up the **entire folder**, including UserData and _cyinstall. Each copy updates independently and retains its own data. **CyInstallerUpdate** (.exe on Windows) is the bundled standalone updater. The user-facing **-portable.zip** is the first-download archive; **-portable-payload.zip** is for the updater.

## Move from 0.1.6 or an older installation {#migration}

The published legacy packages require a **manual first migration**. Save and close the old copy; back up documents and existing settings outside program folders. On Windows the installed settings remain in `%APPDATA%/cymd`; Linux retains its normal XDG config location. Run the official setup in a separate empty folder, or extract the complete new portable archive into a separate folder. Old single-file Windows portable builds used the ordinary app profile; copy the useful settings explicitly to UserData/config after closing both copies. Never overwrite an existing portable profile blindly.

No legacy uninstaller or automatic data deletion is performed. Keep the old copy and backup until you have checked the new installation. Do not let an old uninstaller delete shared settings. Do not install a .deb over an existing .run directory.

**Existing CyInstaller Ed25519/root installations:** an ordinary update cannot downgrade their adopted trust policy to GitHub mode. The local, unpublished 0.1.7 test builds used Ed25519. They require a separate verified GitHub-mode installation, with an external backup and preserved settings/documents; this release does not bypass their trust checks. No Ed25519/root CyInstaller release was publicly distributed for CyMD before 0.1.8.

## Browser and plugin {#web}

The browser edition needs no installation. **Download the offline manual** saves a ZIP: extract the entire directory and open **Documentation.html** directly. The plugin includes the same export. Hosted help stays under the host URL; the desktop and extracted manual work through `file://` without a server.
