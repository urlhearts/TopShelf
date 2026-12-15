<p align="center">
  <img src="./assets/brand/icon.png" width="104" alt="TopShelf logo" />
</p>

<h1 align="center">TopShelf</h1>

<p align="center">
  <strong>Press <code>F3</code> once and your files and favorite apps line up instantly.</strong><br>
  A translucent shelf that stays where you put it, plus a desktop cat named Duoduo who actually keeps you company.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Windows-10%20%7C%2011-0078D4?logo=windows11&logoColor=white" alt="Windows 10 / 11">
  <a href="https://github.com/urlhearts/TopShelf/releases/latest"><img src="https://img.shields.io/badge/release-v1.1.3-2ea44f" alt="Release v1.1.3"></a>
  <img src="https://img.shields.io/badge/size-76.6%20MB-8957e5" alt="76.5 MB">
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-Freeware-24292f" alt="Freeware license"></a>
</p>

<p align="center">
  <a href="https://github.com/urlhearts/TopShelf/releases/latest">
    <img src="https://img.shields.io/badge/%E2%AC%87%20Download%20TopShelf%20v1.1.3-2ea44f?style=for-the-badge&logo=windows11&logoColor=white" height="44" alt="Download TopShelf v1.1.3">
  </a>
  &nbsp;
  <a href="./docs/USER-GUIDE.md">
    <img src="https://img.shields.io/badge/%F0%9F%93%96%20User%20Guide%20(Chinese)-24292f?style=for-the-badge" height="44" alt="User Guide">
  </a>
</p>

<p align="center">
  <a href="./README.md">中文</a> &nbsp;|&nbsp; <b>English</b>
</p>


> **This repository only distributes built Windows binaries and documentation. Source code is not provided; TopShelf is freeware, not open source.**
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
  <img src="./assets/readme/demo-shelf-v1.0.11.gif" width="720"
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
| Cross-PC transfer | **Drag onto a device card on the same Wi-Fi, peer to peer** | Usually needs a cloud drive or shared folder | Usually requires a cloud sign-in |
| Desktop pet | Built-in "Duoduo", decoupled from the shelf | None | None |
| Data | **Fully local, no account** | Local or cloud, depending on the product | Most require an account or cloud sync |
| Price | **Free** | Often paid | Often subscription-based |

---

## Same Wi-Fi, drag it across (LAN transfer)

Install TopShelf on two Windows PCs on the same Wi-Fi / LAN, click the **LAN transfer** button to the right of the shelf search button, and a standalone window opens; the other device appears in the nearby devices list. Drag files or folders onto a device card or the drop area to send a **copy**.

- **Off by default**: nothing listens, broadcasts or goes online until you enable it.
- **Pairing required**: enter the same 6-digit code on both PCs the first time; unpaired devices cannot send.
- **Source stays put**: the sender only reads the source; the receiver only writes a new copy in its receive folder. Name clashes get a `(2)` suffix, never overwritten.
- **Never auto-runs**: received files are not opened, executed or extracted automatically.
- **Fully local**: private IPv4 LAN only, peer to peer, no developer server and no account.

---

## Download v1.1.3

| Edition | Best for | Size | Download |
| :--- | :--- | ---: | :--- |
| **Installer** (recommended) | Long-term daily use; choose the install path, creates desktop and Start menu shortcuts, fastest startup | 76.61 MiB | [TopShelf-Setup-1.1.3.exe](https://github.com/urlhearts/TopShelf/releases/download/v1.1.3/TopShelf-Setup-1.1.3.exe) |
| **Portable** | No installation, a single EXE; self-extracts on every launch | 76.39 MiB | [TopShelf-1.1.3-portable.exe](https://github.com/urlhearts/TopShelf/releases/download/v1.1.3/TopShelf-1.1.3-portable.exe) |
| **ZIP** | Extract once and run `TopShelf.exe`; good for green/portable deployment | 103.00 MiB | [TopShelf-1.1.3-win-x64.zip](https://github.com/urlhearts/TopShelf/releases/download/v1.1.3/TopShelf-1.1.3-win-x64.zip) |

Checksums: [SHA256SUMS.txt](https://github.com/urlhearts/TopShelf/releases/download/v1.1.3/SHA256SUMS.txt)

### Slow download? Use a mirror

Mirrors only forward the Release files from this repository; content is identical to the official source. Mirror services may rate-limit, expire or be temporarily unavailable and **do not replace the official source**. Verify with `SHA256SUMS.txt` after downloading.

| File | Recommended mirror | Backup mirror |
| :--- | :--- | :--- |
| Installer | [Fast download](https://gh.nxnow.top/https://github.com/urlhearts/TopShelf/releases/download/v1.1.3/TopShelf-Setup-1.1.3.exe) | [Backup](https://gh-proxy.com/https://github.com/urlhearts/TopShelf/releases/download/v1.1.3/TopShelf-Setup-1.1.3.exe) |
| Portable | [Fast download](https://gh.nxnow.top/https://github.com/urlhearts/TopShelf/releases/download/v1.1.3/TopShelf-1.1.3-portable.exe) | [Backup](https://gh-proxy.com/https://github.com/urlhearts/TopShelf/releases/download/v1.1.3/TopShelf-1.1.3-portable.exe) |
| ZIP | [Fast download](https://gh.nxnow.top/https://github.com/urlhearts/TopShelf/releases/download/v1.1.3/TopShelf-1.1.3-win-x64.zip) | [Backup](https://gh-proxy.com/https://github.com/urlhearts/TopShelf/releases/download/v1.1.3/TopShelf-1.1.3-win-x64.zip) |
| Checksums | [Fast download](https://gh.nxnow.top/https://github.com/urlhearts/TopShelf/releases/download/v1.1.3/SHA256SUMS.txt) | [Backup](https://gh-proxy.com/https://github.com/urlhearts/TopShelf/releases/download/v1.1.3/SHA256SUMS.txt) |

### Which one should I choose?

- Most users should pick the **Installer**.
- Choose **Portable** if you want to carry it on a USB drive or avoid writing install information.
- Choose the **ZIP** edition for extract-and-run usage with faster startup than the single-file portable build.

> Windows builds are currently not Authenticode-signed, so the first launch may show "Windows protected your PC" or "Unknown publisher". Verify the SHA-256 first, then choose "More info → Run anyway".

---

## Quick start

1. Download and run the installer, or extract the ZIP and run `TopShelf.exe`.
2. First launch: the desktop pet "Duoduo" appears and an 8-chapter onboarding guide opens.
3. Press `F3` to show the shelf and press it again to hide it. You can also drag the shelf by the short handle at the top. To change the key, open the shelf menu → Settings → click the "呼出文件架" (shelf hotkey) row and press the new combination (function keys such as `F8` work alone; letters and digits need `Ctrl` / `Alt` / `Win`).
4. Drag any file, folder, shortcut or app onto the shelf.
5. Double-click the **TopShelf folder** in the first cell to see the 10 most-used files on Windows.
6. To send files to another PC on the same Wi-Fi, enable **LAN transfer** in Settings, pair the devices, then drag files onto the other device card.

---

## macOS build (preview)

The macOS build shares the same code and interface as Windows:

1. Download `TopShelf-<version>-mac-arm64.dmg` (Apple silicon) or `TopShelf-<version>-mac-x64.dmg` (Intel) from [Releases](https://github.com/urlhearts/TopShelf/releases).
2. Builds are currently **unsigned and not notarized**. If macOS says the developer cannot be verified, open **System Settings → Privacy & Security** and click **Open Anyway**, or right-click the app → **Open**.
3. TopShelf lives in the menu bar and hides the Dock icon by default; enable **Show Dock icon** from the menu if you prefer both.
4. The default shortcut is `⌥ Space`. Change it in the shelf → Settings → "Show shelf".
5. The desktop pet is enabled on first launch. Auto-update is not wired up for macOS yet, so check Releases for new versions.

> To let the pet react to global keyboard and mouse input, allow TopShelf in **System Settings → Privacy & Security → Accessibility**. Without it the pet still drags and responds to clicks inside its own window.

---

## Keyboard shortcuts

| Action | Shortcut |
| :--- | :--- |
| Show / hide the shelf | `F3` (default; change it in Settings) |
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
<summary><b>Does LAN transfer move my source files, or need the internet?</b></summary>
<br>
No. The sender only reads the source; the receiver writes a new copy and adds a numeric suffix instead of overwriting. Transfers stay on your private Wi-Fi / LAN, peer to peer, with no developer server and no account. The feature is off by default and stops listening and broadcasting when disabled.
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
Settings, shelf items and the icon cache live in <code>%APPDATA%\topshelf</code>. The uninstaller does not delete this data by default; remove that folder manually if you want a full cleanup.
</details>

<details>
<summary><b>Are multiple monitors and high DPI supported?</b></summary>
<br>
Yes. The shelf remembers the monitor and position it was on and stays sharp at 100% / 125% / 150% / 200% scaling.
</details>

---

## SHA-256 verification

Run this in PowerShell:

```powershell
Get-FileHash .\TopShelf-Setup-1.1.3.exe -Algorithm SHA256
```

Compare the output with [SHA256SUMS.txt](https://github.com/urlhearts/TopShelf/releases/download/v1.1.3/SHA256SUMS.txt). The three checksums are also stored in [checksums/SHA256SUMS.txt](checksums/SHA256SUMS.txt).

```text
092CDEC32E5297C32B8255BD5E806577653CD980AD38E3EC3FA1D7CD87233528  TopShelf-Setup-1.1.3.exe
699F1352AF72226AA207263EA5684C146B38A91884D5443CDFE1A6BD34B0296D  TopShelf-1.1.3-portable.exe
E51FBE2E6CBC63C45F206798328C3CC32C2EEB45CEC253CF56477F31063F90DA  TopShelf-1.1.3-win-x64.zip
```

---

## System requirements

- Windows 10 or Windows 11, 64-bit, or macOS 13+ (Apple silicon or Intel)
- 4 GB RAM or more recommended
- About 400 MB of free disk space
- Windows 7 / 8, 32-bit Windows and Linux are not supported

---

## Privacy

TopShelf does not require an account. File indexing, search, icon caching and usage-frequency statistics all happen locally. File contents, file lists and usage records are never uploaded to the developer's servers.

See the **[privacy notice](docs/PRIVACY.md)** for details (Chinese).

---

## Release information

- Current version: **v1.1.3**
- Release date: **2026-12-15**
- Release notes: [docs/RELEASE_NOTES.md](docs/RELEASE_NOTES.md)

---

## License and third-party components

TopShelf is freeware: free for personal and commercial use, but resale, repackaging and redistribution of modified builds are not permitted. See [LICENSE](LICENSE) for the full terms. Third-party components and assets distributed with the program remain under their respective licenses; see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).