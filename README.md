<p align="center">
  <img src="./assets/brand/icon.png" width="104" alt="TopShelf logo" />
</p>

<h1 align="center">TopShelf</h1>

<p align="center">
  <strong>按一下 <code>F3</code>（Windows）或 <code>⌥ Space</code>（macOS），桌面上的文件和常用应用立刻排好队。</strong><br>
  一个不会乱跑的半透明文件架，和一只真的会陪着你的桌面猫猫「多多」。
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Windows-10%20%7C%2011-0078D4?logo=windows11&logoColor=white" alt="Windows 10 / 11">
  <a href="https://github.com/urlhearts/TopShelf/releases/latest"><img src="https://img.shields.io/badge/release-v1.0.13-2ea44f" alt="Release v1.0.13"></a>
  <img src="https://img.shields.io/badge/size-76.5%20MB-8957e5" alt="76.5 MB">
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-Freeware-24292f" alt="Freeware license"></a>
</p>

<p align="center">
  <a href="https://github.com/urlhearts/TopShelf/releases/latest">
    <img src="https://img.shields.io/badge/%E2%AC%87%20%E4%B8%8B%E8%BD%BD%20TopShelf%20v1.0.13-2ea44f?style=for-the-badge&logo=windows11&logoColor=white" height="44" alt="Download TopShelf v1.0.13">
  </a>
  &nbsp;
  <a href="./docs/USER-GUIDE.md">
    <img src="https://img.shields.io/badge/%F0%9F%93%96%20%E4%BD%BF%E7%94%A8%E6%8C%87%E5%8D%97-24292f?style=for-the-badge" height="44" alt="使用指南">
  </a>
</p>
<p align="center">
  <b>中文</b> &nbsp;|&nbsp; <a href="./README.en.md">English</a>
</p>


> **本仓库只发布已构建的 Windows / macOS 程序与使用资料，不提供源码；软件为免费使用（Freeware），不是开源项目。**
> 隐私说明见 [docs/PRIVACY.md](docs/PRIVACY.md)：文件内容、文件列表和 Windows 使用记录都只在本机读取，不会上传。
> 官方下载在本仓库的 [Releases](https://github.com/urlhearts/TopShelf/releases) 提供；下方另列第三方加速镜像，下载后请用 `SHA256SUMS.txt` 校验。

---

## 一眼看懂 TopShelf

| ⚡ 按 `F3` 就来 | 🗂️ 想放多少放多少 | 🐾 一只真的会陪你的猫 | 🔍 找东西不用翻文件夹 |
| :--- | :--- | :--- | :--- |
| 半透明文件架固定在工作区右上角，点网页、输入、`Alt+Tab` 都不会自动消失，只有再按 `F3` 或点关闭才会收起。 | 5 列网格自动换行，超过 3 行在面板内滚动；根架不设数量上限，文件、文件夹、`.exe`、压缩包、脚本都能放。 | 多多有自己的动作、表情、环形菜单和键鼠互动；它和文件架的生命周期完全独立，`F3` 不会让它消失。 | 中文、拼音全拼、拼音首字母、路径片段都能搜，结果最多 50 条；`Tab` / `Ctrl+K` 打开动作栏，`Space` 快速预览。 |

---

## 它是怎么工作的

<p align="center">
  <img src="./assets/readme/demo-shelf.gif" width="720"
    alt="按 F3 呼出 TopShelf，把 Chrome、Excel 和文件夹拖进文件架，拖动两个图标交换位置，再按 F3 收起">
  <br>
  <sub>真实操作：按 <code>F3</code> 呼出 → 从桌面拖入文件 → 拖动交换位置 → 再按 <code>F3</code> 收起</sub>
</p>

看不懂动画？四步就够了：

| 步骤 | 你做的事 | 会发生什么 |
| :---: | :--- | :--- |
| **1 呼出** | 在任何界面按一下 `F3` | 文件架从屏幕右上角出现，固定在最上层；不抢焦点，不打断你正在打的字 |
| **2 拖入** | 从桌面把文件、文件夹、`.exe`、压缩包直接拖进面板 | 面板整块高亮，松手即加入；只记录路径，原文件不移动、不复制 |
| **3 整理** | 5 列自动排列，第 6 个换到第二行 | 拖动任意两个图标就能交换位置，顺序自动保存，下次打开还是你排好的样子 |
| **4 收起** | 再按一次 `F3`，或点右上角 `×` | 面板整体隐藏，网页、输入框、滚动条立刻恢复正常，不留透明拦截层 |

> 它不是弹窗：点网页、滚动、输入、`Alt+Tab` 都不会让文件架消失——只有 `F3`、右上角 `×` 或托盘的「收起文件架」才会。

---

## 和别的文件架，有什么不一样

| 能力 | **TopShelf** | 传统桌面分组工具 | 启动器 / 搜索工具 |
| :--- | :--- | :--- | :--- |
| 呼出方式 | `F3` 一键，面板常驻 | 桌面分组常驻或双击 | 快捷键唤出搜索框 |
| 失焦行为 | **保持显示**，只有 `F3` / 关闭按钮能收起 | 依具体工具而定 | 通常选择后立即关闭 |
| 容量 | **根架不限数量**，5 列自动换行，超出滚动 | 分组内手动整理 | 不常驻展示文件 |
| 智能视图 | 第一格固定 **Windows 全局高频 Top 10** | 需要手动分组 | 有历史记录，但不常驻桌面 |
| 搜索 | 中文 / 拼音 / 路径，与文件架同一面板 | 多为文件名匹配 | 很强，但通常是独立窗口 |
| 桌面宠物 | 内置「多多」，与文件架解耦 | 无 | 无 |
| 数据 | **纯本地、无账号** | 本地或云端，依产品 | 多数需要账号或云同步 |
| 价格 | **免费** | 多为付费 | 多为订阅制 |

---

## 下载 v1.0.13

| 版本 | 适合场景 | 大小 | 下载 |
| :--- | :--- | ---: | :--- |
| **安装版**（推荐） | 日常长期使用，可选安装路径，自动创建桌面和开始菜单快捷方式，启动最快 | 76.51 MiB | [TopShelf-Setup-1.0.13.exe](https://github.com/urlhearts/TopShelf/releases/download/v1.0.13/TopShelf-Setup-1.0.13.exe) |
| **便携版** | 不想安装，单个 EXE 运行；每次启动需要先自解压 | 76.29 MiB | [TopShelf-1.0.13-portable.exe](https://github.com/urlhearts/TopShelf/releases/download/v1.0.13/TopShelf-1.0.13-portable.exe) |
| **ZIP 解压版** | 解压一次后直接运行 `TopShelf.exe`，适合绿色部署 | 102.87 MiB | [TopShelf-1.0.13-win-x64.zip](https://github.com/urlhearts/TopShelf/releases/download/v1.0.13/TopShelf-1.0.13-win-x64.zip) |

校验文件：[SHA256SUMS.txt](https://github.com/urlhearts/TopShelf/releases/download/v1.0.13/SHA256SUMS.txt)

### 下载慢？使用加速镜像

镜像只是转发本仓库 Release 文件，内容与官方一致；镜像服务可能限速、失效或临时不可用，**不替代官方源**。下载后请用 `SHA256SUMS.txt` 校验。

| 文件 | 推荐镜像 | 备用镜像 |
| :--- | :--- | :--- |
| 安装版 | [加速下载](https://gh.nxnow.top/https://github.com/urlhearts/TopShelf/releases/download/v1.0.13/TopShelf-Setup-1.0.13.exe) | [备用](https://gh-proxy.com/https://github.com/urlhearts/TopShelf/releases/download/v1.0.13/TopShelf-Setup-1.0.13.exe) |
| 便携版 | [加速下载](https://gh.nxnow.top/https://github.com/urlhearts/TopShelf/releases/download/v1.0.13/TopShelf-1.0.13-portable.exe) | [备用](https://gh-proxy.com/https://github.com/urlhearts/TopShelf/releases/download/v1.0.13/TopShelf-1.0.13-portable.exe) |
| ZIP 解压版 | [加速下载](https://gh.nxnow.top/https://github.com/urlhearts/TopShelf/releases/download/v1.0.13/TopShelf-1.0.13-win-x64.zip) | [备用](https://gh-proxy.com/https://github.com/urlhearts/TopShelf/releases/download/v1.0.13/TopShelf-1.0.13-win-x64.zip) |
| 校验文件 | [加速下载](https://gh.nxnow.top/https://github.com/urlhearts/TopShelf/releases/download/v1.0.13/SHA256SUMS.txt) | [备用](https://gh-proxy.com/https://github.com/urlhearts/TopShelf/releases/download/v1.0.13/SHA256SUMS.txt) |

### 应该选哪个？

- 大多数用户选 **安装版**。
- 需要随 U 盘携带或不想写安装信息，选 **便携版**。
- 希望解压即用、启动比单文件便携版更快，选 **ZIP 解压版**。

> Windows 构建目前没有 Authenticode 代码签名，首次运行可能出现"Windows 已保护你的电脑"或"未知发布者"。请先核对 SHA-256，再选择"更多信息 → 仍要运行"。

---

## macOS 下载（v1.0.13）

macOS 版与 Windows 版共用同一套界面与交互，默认以**菜单栏应用**方式运行（默认不显示 Dock 图标，可在菜单里打开「显示 Dock 图标」），默认快捷键是 `⌥ Space`。

| 机型 | 包类型 | 大小 | 下载 |
| :--- | :--- | ---: | :--- |
| **Apple Silicon**（M1 及以上） | DMG 安装包 | 100.19 MiB | [TopShelf-1.0.13-mac-arm64.dmg](https://github.com/urlhearts/TopShelf/releases/download/v1.0.13/TopShelf-1.0.13-mac-arm64.dmg) |
| **Apple Silicon**（M1 及以上） | ZIP 免安装 | 96.74 MiB | [TopShelf-1.0.13-mac-arm64.zip](https://github.com/urlhearts/TopShelf/releases/download/v1.0.13/TopShelf-1.0.13-mac-arm64.zip) |
| **Intel**（x86_64） | DMG 安装包 | 104.59 MiB | [TopShelf-1.0.13-mac-x64.dmg](https://github.com/urlhearts/TopShelf/releases/download/v1.0.13/TopShelf-1.0.13-mac-x64.dmg) |
| **Intel**（x86_64） | ZIP 免安装 | 101.17 MiB | [TopShelf-1.0.13-mac-x64.zip](https://github.com/urlhearts/TopShelf/releases/download/v1.0.13/TopShelf-1.0.13-mac-x64.zip) |

校验文件：[SHA256SUMS-mac-arm64.txt](https://github.com/urlhearts/TopShelf/releases/download/v1.0.13/SHA256SUMS-mac-arm64.txt) · [SHA256SUMS-mac-x64.txt](https://github.com/urlhearts/TopShelf/releases/download/v1.0.13/SHA256SUMS-mac-x64.txt)

### 首次打开（未签名、未公证）

macOS 版目前没有 Apple Developer 签名和公证，从网上下载后会被 Gatekeeper 拦截，**这是预期行为，不是文件真的损坏**。

1. 打开 DMG，把 `TopShelf.app` 拖进「应用程序」。
2. **如果提示「TopShelf 已损坏，建议移到废纸篓」——这是未签名版本的正常提示**，打开「终端」，执行：

   ```bash
   sudo xattr -cr /Applications/TopShelf.app
   open /Applications/TopShelf.app
   ```

   执行完就能正常打开。（提示 `Operation not permitted` 时先去点「允许」再重试，或改用 `xattr -cr` 不带 sudo；只有在你信任下载来源时才这么做。）
3. 如果提示的是「无法打开，因为无法验证开发者」：在「应用程序」里**右键 TopShelf → 打开**，弹窗里再点一次「打开」；或到「系统设置 → 隐私与安全性」底部点「仍要打开」。
4. 之后正常双击即可。ZIP 版同理，先解压出 `.app`、拖进「应用程序」，再执行上面的 `xattr -cr`。

> 全局快捷键 `⌥ Space` 与键鼠互动需要授权：首次使用时会弹窗，或在「系统设置 → 隐私与安全性 → 辅助功能 / 输入监控」中勾选 TopShelf。

macOS 版当前限制：

- 暂未接入自动更新，新版本需手动从 [Releases](https://github.com/urlhearts/TopShelf/releases) 下载；
- 不读取 Windows 使用记录（该数据源只存在于 Windows），智能文件夹暂时不会自动填充；
- 暂未上架 Mac App Store。

---
## 快速开始

1. Windows：下载并运行安装版，或解压 ZIP 后运行 `TopShelf.exe`；macOS：下载对应架构的 DMG（或解压 ZIP），把 `TopShelf.app` 拖进「应用程序」，首次打开按上方 Gatekeeper 说明操作。
2. 首次启动：桌面宠物「多多」出现，并打开 8 章新手引导。
3. 按 `F3` 显示文件架，再按一次收起；也可以用顶部短横拖动它的位置。想换键？打开文件架菜单 →「设置」→ 点击「呼出文件架」一行，直接按下新组合（功能键如 `F8` 可单按，字母或数字需搭配 `Ctrl` / `Alt` / `Win`）。
4. 把任意文件、文件夹、快捷方式或应用拖进文件架；也可以按 `Ctrl + V` 把剪贴板里的图片直接存进文件架。
5. 双击第一格的 **TopShelf 文件夹**，查看 Windows 使用频率最高的 10 个文件。

---

## 常用快捷键

| 操作 | 快捷键 |
| :--- | :--- |
| 显示 / 收起文件架 | Windows：`F3`；macOS：`⌥ Space`（均可在设置中修改） |
| 搜索 | 点击文件架顶部的搜索图标 |
| 粘贴剪贴板图片 | `Ctrl + V` |
| 文件架内选择 | `↑` / `↓` |
| 打开选中文件 | `Enter` |
| 在资源管理器中定位 | `Shift + Enter` |
| 复制选中文件路径 | `Ctrl + Shift + C` |
| 打开动作栏 | `Tab` / `Ctrl + K` |
| 快速预览 | `Space` |
| 返回上一级或收起 | `Esc` |

固定的文件会排在最前，但仍可随时取消固定。

完整说明见 **[使用指南](docs/USER-GUIDE.md)**。

---

## 常见问题

<details>
<summary><b>安装后文件架是空的，正常吗？</b></summary>
<br>
正常。TopShelf 不预置任何示例文件，也不会把整个桌面的文件倒进来。手动拖入的项目会永久保留；第一格的 TopShelf 文件夹会在你日常使用电脑后，逐步显示出最常用的 10 个文件。
</details>

<details>
<summary><b>TopShelf 文件夹里的 10 个文件是怎么来的？</b></summary>
<br>
它们来自 Windows 本地的使用频率记录（程序启动次数 + 最近文档），覆盖所有文件类型，不只是应用。首次安装从零开始统计；第 11 名及以后不会进入这个文件夹，但仍然可以在文件架和搜索里找到。
</details>

<details>
<summary><b>拖进文件架会把文件搬走吗？</b></summary>
<br>
不会。TopShelf 只保存路径引用，不移动、不复制、不改名源文件。删掉架上的条目，也只是删除引用。
</details>

<details>
<summary><b>为什么 F3 打开后点网页不会自动关闭？</b></summary>
<br>
这是刻意设计。文件架是"常驻工具"，不是弹窗。只有再按 <code>F3</code>、点右上角关闭，或从托盘明确收起，它才会隐藏。这样你可以一边看网页一边把文件拖进去。
</details>

<details>
<summary><b>数据存在哪里？卸载会删除吗？</b></summary>
<br>
设置、文件架条目和图标缓存保存在 <code>%APPDATA%\topshelf</code>（macOS 上是 <code>~/Library/Application Support/TopShelf</code>）。卸载程序默认不会删除这份数据；需要彻底清理时手动删除该目录即可。
</details>

<details>
<summary><b>支持多显示器和高 DPI 吗？</b></summary>
<br>
支持。文件架会记住所在显示器与位置，在 100% / 125% / 150% / 200% 缩放下保持清晰。
</details>

---

<details>
<summary><b>macOS 提示「已损坏」或「无法验证开发者」怎么办？</b></summary>
<br>
都是未签名版本的正常提示，不是文件坏了。先把 App 放进「应用程序」，然后在终端执行 <code>sudo xattr -cr /Applications/TopShelf.app</code>，再 <code>open /Applications/TopShelf.app</code> 即可。如果只是「无法验证开发者」，也可以在「应用程序」里右键 TopShelf → 打开 → 再点一次「打开」，或到「系统设置 → 隐私与安全性」底部点「仍要打开」。只需要做一次。
</details>

<details>
<summary><b>macOS 版为什么没有 Dock 图标？</b></summary>
<br>
默认按菜单栏应用运行，图标在屏幕右上角菜单栏。想恢复 Dock 图标，点菜单栏图标 →「显示 Dock 图标」即可，设置会被记住。
</details>

---
## SHA-256 校验

在 PowerShell 中执行：

```powershell
Get-FileHash .\TopShelf-Setup-1.0.13.exe -Algorithm SHA256
```

将输出的哈希与 [SHA256SUMS.txt](https://github.com/urlhearts/TopShelf/releases/download/v1.0.13/SHA256SUMS.txt) 对照。三个文件的校验值也保存在仓库的 [checksums/SHA256SUMS.txt](checksums/SHA256SUMS.txt)。

```text
60fabcab4ab90f8c6e686361283baf80b73500375375626fc670b67b1bdeb181  TopShelf-Setup-1.0.13.exe
ae86ea696ec114c13b878738403cbf4f43bdd7868d7b4516fcab90bbbe2e2b1a  TopShelf-1.0.13-portable.exe
9bb9bf38a6b15b5f2d6ae90689b995725e5670e546e21748805472e82d8dfd31  TopShelf-1.0.13-win-x64.zip
```

macOS 版校验（在终端执行 `shasum -a 256 TopShelf-1.0.13-mac-*.dmg`）；完整校验文件见 [SHA256SUMS-mac-arm64.txt](https://github.com/urlhearts/TopShelf/releases/download/v1.0.13/SHA256SUMS-mac-arm64.txt) 和 [SHA256SUMS-mac-x64.txt](https://github.com/urlhearts/TopShelf/releases/download/v1.0.13/SHA256SUMS-mac-x64.txt)。

```text
79445ed7470a044132ba598a76533f0f7bd9c5b862d2599e4f7d82b2b690e6db  TopShelf-1.0.13-mac-arm64.dmg
8d780581cdf289ed3b9bd5da64368dda01e6a25e3a9992490633ba6f547bb911  TopShelf-1.0.13-mac-arm64.zip
7a9c3f66d75a1d8f1acf8b8618526b17b23fdb7f46ed8c92d4b3995a48e5f5c3  TopShelf-1.0.13-mac-x64.dmg
c6837d10f16e92f93243c2ce5c48bec32018c7bbf02866d81fb7ee41a0b132cf  TopShelf-1.0.13-mac-x64.zip
```

---
## 系统要求

- Windows 10 或 Windows 11，64 位
- 建议 4 GB 以上内存
- 约 400 MB 可用磁盘空间
- 不支持 Windows 7 / 8、32 位 Windows 和 Linux
- macOS 11 及以上：Apple Silicon（M1 及以上）或 Intel x86_64，各提供 DMG 与 ZIP 两种包

---

## 隐私

TopShelf 不需要账号。文件索引、搜索、图标缓存和使用频率统计均在本地完成，不会把文件内容、文件列表或使用记录上传到开发者服务器。

详见 **[隐私说明](docs/PRIVACY.md)**。

---

## 版本说明

- 当前版本：**v1.0.13**
- 发布日期：**2026-12-14**
- 发行说明：[docs/RELEASE_NOTES.md](docs/RELEASE_NOTES.md)

---

## 许可与第三方组件

TopShelf 是免费软件（Freeware），可免费用于个人或商业用途，但不允许转售、重新打包或发布修改版；完整条款见 [LICENSE](LICENSE)。随程序分发的第三方组件和素材继续遵循各自许可，详见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。

