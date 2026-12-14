<p align="center">
  <img src="./assets/brand/icon.png" width="104" alt="TopShelf logo" />
</p>

<h1 align="center">TopShelf</h1>

<p align="center">
  <strong>Press <code>F3</code> on Windows or <code>⌥ Space</code> on macOS, and your files and favorite apps line up instantly.</strong><br>
  A translucent shelf that stays where you put it, plus a desktop cat named Duoduo who actually keeps you company.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Windows-10%20%7C%2011-0078D4?logo=windows11&logoColor=white" alt="Windows 10 / 11">
  <a href="https://github.com/urlhearts/TopShelf/releases/latest"><img src="https://img.shields.io/badge/release-v1.0.13-2ea44f" alt="Release v1.0.13"></a>
  <img src="https://img.shields.io/badge/size-76.5%20MB-8957e5" alt="76.5 MB">
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-Freeware-24292f" alt="Freeware license"></a>
</p>

<p align="center">
  <a href="https://github.com/urlhearts/TopShelf/releases/latest">
    <img src="https://img.shields.io/badge/%E2%AC%87%20Download%20TopShelf%20v1.0.13-2ea44f?style=for-the-badge&logo=windows11&logoColor=white" height="44" alt="Download TopShelf v1.0.13">
  </a>
  &nbsp;
  <a href="./docs/USER-GUIDE.md">
    <img src="https://img.shields.io/badge/%F0%9F%93%96%20User%20Guide%20(Chinese)-24292f?style=for-the-badge" height="44" alt="User Guide">
  </a>
</p>

<p align="center">
  <a href="./README.md">中文</a> &nbsp;|&nbsp; <b>English</b>
</p>


> **This repository only distributes built Windows and macOS binaries plus documentation. Source code is not provided; TopShelf is freeware, not open source.**
> See [docs/PRIVACY.md](docs/PRIVACY.md): file contents, file lists and Windows usage records are read locally and never uploaded.
> Official downloads are available in [Releases](https://github.com/urlhearts/TopShelf/releases). Third-party mirrors are listed below; verify your download with `SHA256SUMS.txt` after downloading.

---

## TopShelf at a glance

| ⚡ One press of `F3` (customizable) | 🗂️ No capacity limit | 🐾 A cat that keeps you company | 🔍 No more digging through folders |
| :--- | :--- | :--- | :--- |
| The translucent shelf stays pinned to the top-right of your work area. Clicking a web page, typing, or `Alt+Tab` will not dismiss it - only another `F3` or the close button does. | A 5-column grid wraps automatically and scrolls inside the panel after 3 rows. The root shelf has no item limit: files, folders, `.exe`, archives and scripts all work. | Duoduo has its own animations, expressions, radial menu and keyboard/mouse reactions. Its lifecycle is completely independent of the shelf - `F3` never makes it disappear. | Search across Chinese, full pinyin, pinyin initials and path fragments, with up to 50 results. `Tab` / `Ctrl+K` opens the action bar, `Space` gives a quick preview. |

---

## How it works

<p align="center">
  <img src="./assets/readme/demo-shelf.gif" width="720"
    alt="Press F3 to open TopShelf, drag Chrome, Excel and a folder onto the shelf, drag two icons to swap them, then press F3 to close">
  <br>
  <sub>Real interaction: press <code>F3</code> to open → drag files in from the desktop → drag to swap positions → press <code>F3</code> again to close</sub>
</p>

Four steps are all it takes:

| Step | What you do | What happens |
| :---: | :--- | :--- |
| **1 Open** | Press `F3` in any app | The shelf appears at the top-right corner of the screen and stays on top. It does not steal focus or interrupt your typing |
| **2 Drop** | Drag files, folders, `.exe` files or archives from the desktop straight onto the panel | The whole panel highlights; release to add. Only the path is recorded - the original file is never moved or copied |
| **3 Arrange** | The 5-column grid fills automatically and the 6th item wraps to a second row | Drag any two icons to swap them; the order is saved and restored the next time you open it |
| **4 Close** | Press `F3` again, or click the `×` at the top-right | The panel hides completely and web pages, input fields and scrolling work normally again - no invisible click-blocking layer is left behind |

> It is not a popup: clicking a web page, scrolling, typing or `Alt+Tab` will not dismiss the shelf. Only `F3`, the `×` button or "Collapse shelf" in the tray menu will.

---

## What makes TopShelf different

| Capability | **TopShelf** | Traditional desktop organizers | Launchers / search tools |
| :--- | :--- | :--- | :--- |
| How it opens | One `F3` press; the panel stays open | Always on the desktop, or double-click | A hotkey opens a search box |
| Focus behavior | **Stays visible**; only `F3` / close can dismiss it | Depends on the tool | Usually closes right after you pick something |
| Capacity | **Unlimited root shelf**, 5-column wrap with scrolling | Manual grouping | Rarely shows files persistently |
| Smart view | First cell is a fixed **Windows global top-10 most-used** folder | Requires manual grouping | Has history, but not on the desktop |
| Search | Chinese / pinyin / paths, in the same panel as the shelf | Mostly filename matching | Very powerful, but usually a separate window |
| Desktop pet | Built-in "Duoduo", decoupled from the shelf | None | None |
| Data | **Fully local, no account** | Local or cloud, depending on the product | Most require an account or cloud sync |
| Price | **Free** | Often paid | Often subscription-based |

---

## Download v1.0.13

| Edition | Best for | Size | Download |
| :--- | :--- | ---: | :--- |
| **Installer** (recommended) | Long-term daily use; choose the install path, creates desktop and Start menu shortcuts, fastest startup | 76.51 MiB | [TopShelf-Setup-1.0.13.exe](https://github.com/urlhearts/TopShelf/releases/download/v1.0.13/TopShelf-Setup-1.0.13.exe) |
| **Portable** | No installation, a single EXE; self-extracts on every launch | 76.29 MiB | [TopShelf-1.0.13-portable.exe](https://github.com/urlhearts/TopShelf/releases/download/v1.0.13/TopShelf-1.0.13-portable.exe) |
| **ZIP** | Extract once and run `TopShelf.exe`; good for green/portable deployment | 102.87 MiB | [TopShelf-1.0.13-win-x64.zip](https://github.com/urlhearts/TopShelf/releases/download/v1.0.13/TopShelf-1.0.13-win-x64.zip) |

Checksums: [SHA256SUMS.txt](https://github.com/urlhearts/TopShelf/releases/download/v1.0.13/SHA256SUMS.txt)

### Slow download? Use a mirror

Mirrors only forward the Release files from this repository; content is identical to the official source. Mirror services may rate-limit, expire or be temporarily unavailable and **do not replace the official source**. Verify with `SHA256SUMS.txt` after downloading.

| File | Recommended mirror | Backup mirror |
| :--- | :--- | :--- |
| Installer | [Fast download](https://gh.nxnow.top/https://github.com/urlhearts/TopShelf/releases/download/v1.0.13/TopShelf-Setup-1.0.13.exe) | [Backup](https://gh-proxy.com/https://github.com/urlhearts/TopShelf/releases/download/v1.0.13/TopShelf-Setup-1.0.13.exe) |
| Portable | [Fast download](https://gh.nxnow.top/https://github.com/urlhearts/TopShelf/releases/download/v1.0.13/TopShelf-1.0.13-portable.exe) | [Backup](https://gh-proxy.com/https://github.com/urlhearts/TopShelf/releases/download/v1.0.13/TopShelf-1.0.13-portable.exe) |
| ZIP | [Fast download](https://gh.nxnow.top/https://github.com/urlhearts/TopShelf/releases/download/v1.0.13/TopShelf-1.0.13-win-x64.zip) | [Backup](https://gh-proxy.com/https://github.com/urlhearts/TopShelf/releases/download/v1.0.13/TopShelf-1.0.13-win-x64.zip) |
| Checksums | [Fast download](https://gh.nxnow.top/https://github.com/urlhearts/TopShelf/releases/download/v1.0.13/SHA256SUMS.txt) | [Backup](https://gh-proxy.com/https://github.com/urlhearts/TopShelf/releases/download/v1.0.13/SHA256SUMS.txt) |

### Which one should I choose?

- Most users should pick the **Installer**.
- Choose **Portable** if you want to carry it on a USB drive or avoid writing install information.
- Choose the **ZIP** edition for extract-and-run usage with faster startup than the single-file portable build.

> Windows builds are currently not Authenticode-signed, so the first launch may show "Windows protected your PC" or "Unknown publisher". Verify the SHA-256 first, then choose "More info → Run anyway".

---

## macOS download (v1.0.13)

The macOS build shares the same UI and interactions as Windows. It runs as a **menu bar app** by default (no Dock icon; turn on "Show Dock Icon" from the menu), and the default hotkey is `⌥ Space`.

| Mac | Package | Size | Download |
| :--- | :--- | ---: | :--- |
| **Apple Silicon** (M1 and later) | DMG | 100.19 MiB | [TopShelf-1.0.13-mac-arm64.dmg](https://github.com/urlhearts/TopShelf/releases/download/v1.0.13/TopShelf-1.0.13-mac-arm64.dmg) |
| **Apple Silicon** (M1 and later) | ZIP | 96.74 MiB | [TopShelf-1.0.13-mac-arm64.zip](https://github.com/urlhearts/TopShelf/releases/download/v1.0.13/TopShelf-1.0.13-mac-arm64.zip) |
| **Intel** (x86_64) | DMG | 104.59 MiB | [TopShelf-1.0.13-mac-x64.dmg](https://github.com/urlhearts/TopShelf/releases/download/v1.0.13/TopShelf-1.0.13-mac-x64.dmg) |
| **Intel** (x86_64) | ZIP | 101.17 MiB | [TopShelf-1.0.13-mac-x64.zip](https://github.com/urlhearts/TopShelf/releases/download/v1.0.13/TopShelf-1.0.13-mac-x64.zip) |

Checksums: [SHA256SUMS-mac-arm64.txt](https://github.com/urlhearts/TopShelf/releases/download/v1.0.13/SHA256SUMS-mac-arm64.txt) · [SHA256SUMS-mac-x64.txt](https://github.com/urlhearts/TopShelf/releases/download/v1.0.13/SHA256SUMS-mac-x64.txt)

### First launch (unsigned, not notarized)

The macOS build has no Apple Developer signature or notarization yet, so Gatekeeper will block the first launch. **This is expected, not a corrupted download.**

1. Open the DMG and drag `TopShelf.app` into Applications.
2. **If macOS says "TopShelf is damaged and can't be opened" (the usual message for unsigned builds)**, open Terminal and run:

   ```bash
   sudo xattr -cr /Applications/TopShelf.app
   open /Applications/TopShelf.app
   ```

   If you see `Operation not permitted`, approve the prompt and retry, or drop `sudo`. Only do this if you trust the download source.
3. If instead macOS says the developer cannot be verified: in Applications, **right-click TopShelf → Open**, then click **Open** again; or use **System Settings → Privacy & Security → Open Anyway**.
4. Afterwards a normal double-click works. For the ZIP build, extract the `.app`, move it to Applications and run the same `xattr -cr`.

> The global `⌥ Space` hotkey and keyboard/mouse reactions need permission: macOS asks on first use, or enable TopShelf under **System Settings → Privacy & Security → Accessibility / Input Monitoring**.

Known limitations on macOS:

- No auto-update yet; get new versions manually from [Releases](https://github.com/urlhearts/TopShelf/releases).
- The smart folder does not read Windows usage records (that data source only exists on Windows), so it will not fill automatically for now.
- Not yet on the Mac App Store.

---
## Quick start

1. Windows: download and run the installer, or extract the ZIP and run `TopShelf.exe`. macOS: download the DMG for your architecture (or the ZIP), drag `TopShelf.app` into Applications, and see the Gatekeeper steps above for the first launch.
2. First launch: the desktop pet "Duoduo" appears and an 8-chapter onboarding guide opens.
3. Press `F3` to show the shelf and press it again to hide it. You can also drag the shelf by the short handle at the top. To change the key, open the shelf menu → Settings → click the "呼出文件架" (shelf hotkey) row and press the new combination (function keys such as `F8` work alone; letters and digits need `Ctrl` / `Alt` / `Win`).
4. Drag any file, folder, shortcut or app onto the shelf.
5. Double-click the **TopShelf folder** in the first cell to see the 10 most-used files on Windows.

---

## Keyboard shortcuts

| Action | Shortcut |
| :--- | :--- |
| Show / hide the shelf | Windows: `F3`; macOS: `⌥ Space` (both changeable in Settings) |
| Search | Click the search icon at the top of the shelf |
| Select within the shelf | `↑` / `↓` |
| Open the selected item | `Enter` |
| Reveal in File Explorer | `Shift + Enter` |
| Copy the selected file path | `Ctrl + Shift + C` |
| Open the action bar | `Tab` / `Ctrl + K` |
| Quick preview | `Space` |
| Go back one level or close | `Esc` |

The full guide is currently available in Chinese: **[User Guide](docs/USER-GUIDE.md)**.

---

## FAQ

<details>
<summary><b>The shelf is empty after installation. Is that normal?</b></summary>
<br>
Yes. TopShelf does not ship with sample files and does not import your whole desktop. Items you drag in manually are kept permanently. The TopShelf folder in the first cell gradually fills with your 10 most-used files as you use your PC.
</details>

<details>
<summary><b>Where do the 10 files in the TopShelf folder come from?</b></summary>
<br>
They come from Windows' local usage records (program launch counts + recent documents) and cover all file types, not just applications. Counting starts from zero on a fresh install. Anything ranked 11th or lower does not enter the folder but can still be found on the shelf and in search.
</details>

<details>
<summary><b>Does dragging a file onto the shelf move it?</b></summary>
<br>
No. TopShelf only stores a path reference. It never moves, copies or renames the source file. Removing an entry from the shelf only removes the reference.
</details>

<details>
<summary><b>Why doesn't the shelf close when I click a web page after pressing F3?</b></summary>
<br>
This is intentional. The shelf is a persistent tool, not a popup. It only hides when you press <code>F3</code> again, click the close button, or explicitly collapse it from the tray. That way you can browse a page and drag files onto the shelf at the same time.
</details>

<details>
<summary><b>Where is my data stored? Will uninstalling delete it?</b></summary>
<br>
Settings, shelf items and the icon cache live in <code>%APPDATA%\topshelf</code> (<code>~/Library/Application Support/TopShelf</code> on macOS). The uninstaller does not delete this data by default; remove that folder manually if you want a full cleanup.
</details>

<details>
<summary><b>Are multiple monitors and high DPI supported?</b></summary>
<br>
Yes. The shelf remembers the monitor and position it was on and stays sharp at 100% / 125% / 150% / 200% scaling.
</details>

---

<details>
<summary><b>macOS says the app "is damaged" or "cannot be verified" — what do I do?</b></summary>
<br>
Both are normal for an unsigned build; the file is not actually corrupted. Move the app to Applications, then run <code>sudo xattr -cr /Applications/TopShelf.app</code> followed by <code>open /Applications/TopShelf.app</code> in Terminal. If you only see the "cannot be verified" message, right-click TopShelf → Open → Open again, or use System Settings → Privacy &amp; Security → Open Anyway. You only need to do this once.
</details>

<details>
<summary><b>Why is there no Dock icon on macOS?</b></summary>
<br>
It runs as a menu bar app by default, with the icon in the top-right menu bar. To get a Dock icon back, click the menu bar icon → "Show Dock Icon"; the choice is remembered.
</details>

---
## SHA-256 verification

Run this in PowerShell:

```powershell
Get-FileHash .\TopShelf-Setup-1.0.13.exe -Algorithm SHA256
```

Compare the output with [SHA256SUMS.txt](https://github.com/urlhearts/TopShelf/releases/download/v1.0.13/SHA256SUMS.txt). The three checksums are also stored in [checksums/SHA256SUMS.txt](checksums/SHA256SUMS.txt).

```text
60fabcab4ab90f8c6e686361283baf80b73500375375626fc670b67b1bdeb181  TopShelf-Setup-1.0.13.exe
ae86ea696ec114c13b878738403cbf4f43bdd7868d7b4516fcab90bbbe2e2b1a  TopShelf-1.0.13-portable.exe
9bb9bf38a6b15b5f2d6ae90689b995725e5670e546e21748805472e82d8dfd31  TopShelf-1.0.13-win-x64.zip
```

macOS checksums (run `shasum -a 256 TopShelf-1.0.13-mac-*.dmg` in Terminal); full files: [SHA256SUMS-mac-arm64.txt](https://github.com/urlhearts/TopShelf/releases/download/v1.0.13/SHA256SUMS-mac-arm64.txt) and [SHA256SUMS-mac-x64.txt](https://github.com/urlhearts/TopShelf/releases/download/v1.0.13/SHA256SUMS-mac-x64.txt).

```text
79445ed7470a044132ba598a76533f0f7bd9c5b862d2599e4f7d82b2b690e6db  TopShelf-1.0.13-mac-arm64.dmg
8d780581cdf289ed3b9bd5da64368dda01e6a25e3a9992490633ba6f547bb911  TopShelf-1.0.13-mac-arm64.zip
7a9c3f66d75a1d8f1acf8b8618526b17b23fdb7f46ed8c92d4b3995a48e5f5c3  TopShelf-1.0.13-mac-x64.dmg
c6837d10f16e92f93243c2ce5c48bec32018c7bbf02866d81fb7ee41a0b132cf  TopShelf-1.0.13-mac-x64.zip
```
## System requirements

- Windows 10 or Windows 11, 64-bit
- 4 GB RAM or more recommended
- About 400 MB of free disk space
- Windows 7 / 8, 32-bit Windows and Linux are not supported
- macOS 11 or later with Apple Silicon (M1 and later) or Intel x86_64; DMG and ZIP builds are provided for both

---

## Privacy

TopShelf does not require an account. File indexing, search, icon caching and usage-frequency statistics all happen locally. File contents, file lists and usage records are never uploaded to the developer's servers.

See the **[privacy notice](docs/PRIVACY.md)** for details (Chinese).

---

## Release information

- Current version: **v1.0.13**
- Release date: **2026-12-14**
- Release notes: [docs/RELEASE_NOTES.md](docs/RELEASE_NOTES.md)

---

## License and third-party components

TopShelf is freeware: free for personal and commercial use, but resale, repackaging and redistribution of modified builds are not permitted. See [LICENSE](LICENSE) for the full terms. Third-party components and assets distributed with the program remain under their respective licenses; see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).