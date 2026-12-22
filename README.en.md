<p align="center">
  <img src="./assets/brand/icon.png" width="104" alt="TopShelf logo" />
</p>

<h1 align="center">TopShelf</h1>

<p align="center">
  <strong>Press <code>F3</code>. Your Windows file shelf stays right where you need it.</strong><br>
  A persistent, multi-region file shelf that stays open while you switch windows, stores paths only, and never moves your source files. Free, no account, no work-file uploads.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Windows-10%20%7C%2011-0078D4?logo=windows11&logoColor=white" alt="Windows 10 / 11">
  <a href="https://github.com/urlhearts/TopShelf/releases/latest"><img src="https://img.shields.io/badge/release-v1.2.0-2ea44f" alt="Release v1.2.0"></a>
  <img src="https://img.shields.io/badge/size-72.5%20MB-8957e5" alt="72.5 MB">
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-Freeware-24292f" alt="Freeware license"></a>
</p>

<p align="center">
  <a href="https://github.com/urlhearts/TopShelf/releases/latest">
    <img src="https://img.shields.io/badge/%E2%AC%87%20Download%20TopShelf%20v1.2.0-2ea44f?style=for-the-badge&logo=windows11&logoColor=white" height="44" alt="Download TopShelf v1.2.0">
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
> See [docs/PRIVACY.md](docs/PRIVACY.md): file contents, file lists and Windows usage records are read locally and are not uploaded.
> Official downloads are available in [Releases](https://github.com/urlhearts/TopShelf/releases). Third-party mirrors are listed below; verify your download with `SHA256SUMS.txt` after downloading.

---

## TopShelf at a glance

| ⚡ F3 to open. Stays open. | 🗂️ Multiple regions, room for everything | 🔍 Find files without folder digging | 🔒 Free, local-first, no account |
| :--- | :--- | :--- | :--- |
| The translucent shelf stays pinned to the top-right of your work area. Clicking a web page, typing or pressing `Alt+Tab` will not dismiss it; only `F3`, Close or the tray command hides it. | Click `+` to create up to 12 custom regions, each with its own name, colour and item order. Every region uses an auto-wrapping 4-column grid with no item limit at the root shelf and scrolling after 3 rows. Paths are stored as references; source files are never moved or overwritten. | Search Chinese names, full pinyin, pinyin initials and path fragments, with up to 50 results. `ext:`, `in:` and exclusion filters appear as removable chips, and recent searches stay local to this device. | No sign-up, no telemetry, no uploads of file contents or file lists. LAN transfers are peer-to-peer and never route through a developer server. |

---

## How it works

<p align="center">
  <img src="./assets/readme/demo-shelf.gif" width="720"
    alt="Older real-interaction GIF: press F3 to open TopShelf, drag files onto the shelf, swap two icons, then press F3 to close">
  <br>
  <sub>Older real-interaction demo (F3 open, drop, swap and close only); not a recording of the current multi-region 4-column build</sub>
</p>

Four steps are all it takes:

| Step | What you do | What happens |
| :---: | :--- | :--- |
| **1 Open** | Press `F3` in any app | The shelf appears at the top-right corner of the screen and stays on top. It does not steal focus or interrupt your typing |
| **2 Drop** | Drag files, folders, `.exe` files or archives from the desktop straight onto the panel | The whole panel highlights; release to add. Only the path is recorded - the original file is never moved or copied |
| **3 Arrange** | Each region has its own 4-column grid and wraps the 5th item to a second row | Drag icons to reorder within a region or drop them onto another region to move them; drag the region header to reorder regions, and every region keeps its layout across restarts |
| **4 Close** | Press `F3` again, or click the `×` at the top-right | The panel hides completely and web pages, input fields and scrolling work normally again - no invisible click-blocking layer is left behind |

> It is not a popup: clicking a web page, scrolling, typing or `Alt+Tab` will not dismiss the shelf. Only `F3`, the `×` button or "Collapse shelf" in the tray menu will.

---

## Five actions once an item is selected

Press `Tab` or `Ctrl + K` to open the action bar. There are **five file actions**:

| Action | What it does |
| :--- | :--- |
| **Open** | Opens the item with its default app, or enters a folder |
| **Reveal in File Explorer** | Opens File Explorer with the item selected |
| **Copy path** | Copies the full path to the clipboard |
| **Compress to ZIP** | Compresses the selected file or folder into a ZIP archive |
| **Copy file** | Puts the path on the clipboard as a Windows file-drop list, ready to paste into chat, email or File Explorer. It is not the Windows share sheet and does not move the source file |

"Pin to front" changes display order inside the shelf only; it does not alter files on disk.

Batch open, reveal, copy path, copy file and compression show a compact progress card at the bottom. If some items fail, the card keeps the failure reason and offers **Retry failed items**; retries touch only failed items, so successful opens and archives are not repeated, and source files are never modified.

---

## What makes TopShelf different

| Capability | **TopShelf** | Traditional desktop organizers | Launchers / search tools |
| :--- | :--- | :--- | :--- |
| How it opens | One `F3` press; the panel appears on demand | Always on the desktop, or double-click | A hotkey opens a search box |
| Focus behavior | **Stays visible**; only `F3`, Close or a tray command hides it | Depends on the product | Usually closes after you pick something |
| Regions & capacity | **Default region + up to 12 custom regions**, each with its own name, colour and order; 4-column wrap and an unlimited root shelf | Multi-region tools usually organize the whole desktop with rules | Rarely shows files persistently |
| Smart view | First cell is a fixed **Windows global top-8 most-used** folder | Manual grouping required | Has history, but not on the desktop |
| Search | Chinese / pinyin / paths, inside the same panel | Depends on the product | Usually a separate window or command palette |
| Cross-PC transfer | **Drag onto a device card on the same private LAN, peer to peer** | Usually needs a cloud drive or shared folder | Depends on the product |
| Data and account | **Free, no account, no work-file uploads** | Depends on the product | Depends on the product |
| Desktop pet | Optional companion "Duoduo", decoupled from the shelf | None | None |

See **[How TopShelf compares](docs/COMPARISON.md)** for a fuller selection guide.

---

## Same Wi-Fi, drag it across (LAN transfer)

Install TopShelf on two Windows PCs on the same Wi-Fi / LAN, click the **LAN transfer** button to the right of the shelf search button, and a standalone window opens. The other device appears in the nearby devices list. Drag files or folders onto a device card or the drop area to send a **copy**.

- **On by default since v1.1.3; one-switch off**: the switch in the window's top bar controls transfers. Turning it off immediately stops listening and broadcasting. A saved "off" state persists across restarts.
- **No verification code**: nearby devices are discovered automatically and can be clicked to send. The first send completes the certificate-pinning and token handshake in the background with no pairing prompt.
- **Confirm before writing**: when a request arrives, the receiving PC always shows a confirmation dialog, even if the transfer window is closed. It shows the sender, file count and list, total size, and destination. Click `×` on an item to exclude it, or **Clear** to cancel the whole batch. Files are written only after **Receive** is clicked.
- **Send to multiple PCs**: select several nearby devices and send the same batch to all of them at once. Up to three devices transfer in parallel; additional jobs queue automatically and keep separate progress on each device card.
- **Add to TopShelf after receiving**: enabled by default. Received files are added to the primary TopShelf region as references only, and this option can be turned off. Received files are never opened, executed or extracted automatically.
- **Queue and resume**: when a device already has a task, new sends queue automatically. A compact summary shows the active file, progress and queued count; failed records offer **Retry** and resume from the bytes the receiver already wrote.
- **Source stays put**: the sender only reads the source; the receiver writes a new copy in its receive folder. Name clashes get a `(2)` or `(3)` suffix, never overwritten.
- **Never auto-runs**: received files are not opened, executed or extracted automatically. The last 50 transfers are listed locally.
- **Peer to peer**: private RFC1918 IPv4 LAN only, with no developer server, account or cloud drive.

---

## Download v1.2.0

| Edition | Best for | Size | Download |
| :--- | :--- | ---: | :--- |
| **Installer** (recommended) | Long-term daily use; choose the install path, creates desktop and Start menu shortcuts, fastest startup | 72.53 MiB | [TopShelf-Setup-1.2.0.exe](https://github.com/urlhearts/TopShelf/releases/download/v1.2.0/TopShelf-Setup-1.2.0.exe) |
| **Portable** | No installation, a single EXE; self-extracts on every launch | 72.32 MiB | [TopShelf-1.2.0-portable.exe](https://github.com/urlhearts/TopShelf/releases/download/v1.2.0/TopShelf-1.2.0-portable.exe) |
| **ZIP** | Extract once and run `TopShelf.exe`; good for green/portable deployment | 98.29 MiB | [TopShelf-1.2.0-win-x64.zip](https://github.com/urlhearts/TopShelf/releases/download/v1.2.0/TopShelf-1.2.0-win-x64.zip) |

Checksums: [SHA256SUMS.txt](https://github.com/urlhearts/TopShelf/releases/download/v1.2.0/SHA256SUMS.txt)

### Slow download? Use a mirror

Mirrors only forward the Release files from this repository; content is identical to the official source. Mirror services may rate-limit, expire or be temporarily unavailable and **do not replace the official source**. Verify with `SHA256SUMS.txt` after downloading.

| File | Recommended mirror | Backup mirror |
| :--- | :--- | :--- |
| Installer | [Fast download](https://gh.nxnow.top/https://github.com/urlhearts/TopShelf/releases/download/v1.2.0/TopShelf-Setup-1.2.0.exe) | [Backup](https://gh-proxy.com/https://github.com/urlhearts/TopShelf/releases/download/v1.2.0/TopShelf-Setup-1.2.0.exe) |
| Portable | [Fast download](https://gh.nxnow.top/https://github.com/urlhearts/TopShelf/releases/download/v1.2.0/TopShelf-1.2.0-portable.exe) | [Backup](https://gh-proxy.com/https://github.com/urlhearts/TopShelf/releases/download/v1.2.0/TopShelf-1.2.0-portable.exe) |
| ZIP | [Fast download](https://gh.nxnow.top/https://github.com/urlhearts/TopShelf/releases/download/v1.2.0/TopShelf-1.2.0-win-x64.zip) | [Backup](https://gh-proxy.com/https://github.com/urlhearts/TopShelf/releases/download/v1.2.0/TopShelf-1.2.0-win-x64.zip) |
| Checksums | [Fast download](https://gh.nxnow.top/https://github.com/urlhearts/TopShelf/releases/download/v1.2.0/SHA256SUMS.txt) | [Backup](https://gh-proxy.com/https://github.com/urlhearts/TopShelf/releases/download/v1.2.0/SHA256SUMS.txt) |

### Which one should I choose?

- Most users should pick the **Installer**.
- Choose **Portable** if you want to carry it on a USB drive or avoid writing install information.
- Choose the **ZIP** edition for extract-and-run usage with faster startup than the single-file portable build.

> Windows builds are currently not Authenticode-signed, so the first launch may show "Windows protected your PC" or "Unknown publisher". Verify the SHA-256 first, then choose "More info → Run anyway".

---

## Quick start

1. Download and run the installer, or extract the ZIP and run `TopShelf.exe`.
2. First launch opens the onboarding guide; the desktop pet "Duoduo" is an optional companion and does not affect shelf use.
3. Press `F3` to show the shelf and press it again to hide it. You can also drag the shelf by the short handle at the top. To change the key, open the shelf menu → Settings → click the "呼出文件架" (shelf hotkey) row and press the new combination (function keys such as `F8` work alone; letters and digits need `Ctrl` / `Alt` / `Win`).
4. Drag any file, folder, shortcut or app onto the shelf. Press `Ctrl + V` to save a clipboard image as a local shelf item.
5. Double-click the **TopShelf folder** in the first cell to see the 8 most-used files on Windows (4 columns × 2 rows).
6. Want separate shelves for different projects? Click `+` at the top of the shelf; double-click a region tab to rename it or change its colour, drag the region header to reorder regions, and drag a file onto another region to move it there. Hold `Ctrl` and click items in other visible regions to select across regions, then drag any selected item to move the whole set or merge it into one of its source regions.
7. To send files to other PCs on the same LAN, click **LAN transfer** to the right of the search button, select one or more nearby devices, add the files and click **Send**. The receiving PC must confirm the request before any file is written.

---

## Keyboard shortcuts

| Action | Shortcut |
| :--- | :--- |
| Show / hide the shelf | `F3` (default; change it in Settings) |
| Search | Click the search icon at the top of the shelf |
| Paste clipboard image | `Ctrl + V` |
| Move focus inside the shelf | `↑` / `↓` / `←` / `→`, `Home` / `End` |
| Multi-select items in the current region | `Ctrl + Space`, `Shift + arrows`, `Ctrl + A` |
| Multi-select across regions | Hold `Ctrl` and click items in other visible regions (the active region does not change) |
| Open the selected item | `Enter` |
| Reveal in File Explorer | `Shift + Enter` |
| Copy the selected file path | `Ctrl + Shift + C` |
| Open the action bar | `Tab` on a focused file, or `Ctrl + K` anywhere |
| Undo the last shelf action | `Ctrl + Z` (native text undo inside inputs) |
| Quick preview | `Space` |
| Go back one level or close | `Esc` |

`F3` shows the shelf without stealing focus. Once the shelf has focus, `Tab` moves between toolbar controls and files; on a focused file, `Shift + Tab` returns to the toolbar and `Tab` opens the action bar.

After a cross-region selection, drag any selected item onto another region to move all selected references as one transaction, or drop it onto one of the source regions to merge them there without duplicates. Only region membership changes; original files on disk are never moved, copied or deleted.

`Ctrl + Z` undoes the latest reference add, compression, region delete, region reorder or cross-region move (including multi-source moves and merges) within 10 minutes. If the affected regions changed afterwards, undo refuses to overwrite newer work and never deletes source files.

The full guide is currently available in Chinese: **[User Guide](docs/USER-GUIDE.md)**. See also **[FAQ](docs/FAQ.md)**.

---

## FAQ

<details>
<summary><b>The shelf is empty after installation. Is that normal?</b></summary>
<br>
Yes. TopShelf does not ship with sample files and does not import your whole desktop. Items you drag in manually are kept permanently. The TopShelf folder in the first cell gradually fills with your 8 most-used files as you use your PC.
</details>

<details>
<summary><b>Where do the 8 files in the TopShelf folder come from?</b></summary>
<br>
They come from Windows' local usage records (program launch counts + recent documents) and cover all file types, not just applications. Counting starts from zero on a fresh install. Anything ranked 9th or lower does not enter the folder but can still be found on the shelf and in search.
</details>

<details>
<summary><b>Does LAN transfer move my source files, or need the internet?</b></summary>
<br>
No. The sender only reads the source; the receiver writes a new copy and adds a numeric suffix instead of overwriting. Transfers stay on your private IPv4 LAN, peer to peer, with no developer server and no account. The feature is on by default since v1.1.3 and can be turned off with the switch in the transfer window's top bar; turning it off immediately stops listening and broadcasting. Since v1.2.0, the receiving PC always opens a confirmation dialog before writing, where individual files can be excluded or the whole batch cleared. You can also select several devices and send the same files to all of them.
</details>

<details>
<summary><b>Does dragging a file onto the shelf move it?</b></summary>
<br>
No. TopShelf only stores a path reference. It never moves, copies or renames the source file. Removing an entry from the shelf only removes the reference.
</details>

<details>
<summary><b>Where are clipboard images saved?</b></summary>
<br>
They are saved to <code>%APPDATA%\topshelf\clipboard-images</code> and added to the shelf as a new item. The original image on the clipboard is left untouched. Repeated pastes get <code>(2)</code>, <code>(3)</code> suffixes instead of overwriting earlier screenshots.
</details>

<details>
<summary><b>Why doesn't the shelf close when I click a web page after pressing F3?</b></summary>
<br>
This is intentional. The shelf is a persistent tool, not a popup. It only hides when you press <code>F3</code> again, click the close button, or explicitly collapse it from the tray. That way you can browse a page and drag files onto the shelf at the same time.
</details>

<details>
<summary><b>Where is my data stored? Will uninstalling delete it?</b></summary>
<br>
Settings, shelf items, clipboard images (<code>clipboard-images</code>), transfer history and local statistics live in <code>%APPDATA%\topshelf</code>. The uninstaller does not delete this data by default; remove that folder manually if you want a full cleanup.
</details>

<details>
<summary><b>Are multiple monitors and high DPI supported?</b></summary>
<br>
Yes. The shelf remembers its monitor and position, and the shelf, search, settings, LAN transfer and onboarding surfaces are regression-checked at 100% / 125% / 150% / 200% scaling in both light and dark themes. Utility windows shrink and centre within compact DIP work areas instead of opening off-screen. After sleep/resume or display changes, TopShelf re-registers its shortcut, restarts input monitoring and clears any interrupted drag state.
</details>

---

## SHA-256 verification

Run this in PowerShell:

```powershell
Get-FileHash .\TopShelf-Setup-1.2.0.exe -Algorithm SHA256
```

Compare the output with [SHA256SUMS.txt](https://github.com/urlhearts/TopShelf/releases/download/v1.2.0/SHA256SUMS.txt). The three checksums are also stored in [checksums/SHA256SUMS.txt](checksums/SHA256SUMS.txt).

```text
a2eb24b16c99400427943c7d5d82fe0e57fbb6b74711349d4463514095b9ff1e  TopShelf-Setup-1.2.0.exe
aa4c7a29aa9cc9811615de13b2af0e1c356a4fd0778d2180beb2e8d4646230d7  TopShelf-1.2.0-portable.exe
c7681c18ab4785f4ff05d90f7fa761ebc2147538127204e4d27a99774b7aa3bb  TopShelf-1.2.0-win-x64.zip
```

---

## Release integrity and signing

The current official **v1.2.0 Windows builds are not Authenticode-signed**, so SmartScreen may show an unknown publisher. This is a factual disclosure, not a claim that the builds are signed or Microsoft-certified.

The SHA-256 values for all three release assets are stored in [checksums/SHA256SUMS.txt](checksums/SHA256SUMS.txt) and match the `SHA256SUMS.txt` attached to the GitHub Release. Verify the hash after downloading before deciding whether to run the file.

---

## System requirements

- Windows 10 or Windows 11, 64-bit
- 4 GB RAM or more recommended
- About 400 MB of free disk space
- Windows 7 / 8, 32-bit Windows and Linux are not supported

---

## Privacy

TopShelf does not require an account. File indexing, search, icon caching and usage-frequency statistics all happen locally. File contents, file lists and usage records are never uploaded to the developer's servers.

See the **[privacy notice](docs/PRIVACY.md)** for details (Chinese).

---

## Release information

- Current version: **v1.2.0**
- Release date: **2026-12-22**
- Highlights: receiver confirmation and per-file exclusion for LAN transfer, multi-device batch sending, draggable settings with position memory, a redesigned iOS-style hotkey card, a region-title glyph fix, and a lighter installer
- Release notes: [docs/RELEASE_NOTES.md](docs/RELEASE_NOTES.md)

---

## License and third-party components

TopShelf is freeware: free for personal and commercial use, but resale, commercial redistribution, modified or repackaged builds, removal of notices and misrepresentation of authorship are not permitted. See [LICENSE](LICENSE) for the full terms. Versions v1.0.11 and earlier were previously released under the MIT License; that historical license cannot be revoked. Third-party components and assets distributed with the program remain under their respective licenses; see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
