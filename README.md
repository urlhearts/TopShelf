<p align="center">
  <img src="./assets/brand/icon.png" width="104" alt="TopShelf logo" />
</p>

<h1 align="center">TopShelf</h1>

<p align="center">
  <strong>按一下 <code>F3</code>（可自定义），桌面上的文件和常用应用立刻排好队。</strong><br>
  一个不会乱跑的半透明文件架，和一只真的会陪着你的桌面猫猫「多多」。
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Windows-10%20%7C%2011-0078D4?logo=windows11&logoColor=white" alt="Windows 10 / 11">
  <a href="https://github.com/urlhearts/TopShelf/releases/latest"><img src="https://img.shields.io/badge/release-v1.0.11-2ea44f" alt="Release v1.0.11"></a>
  <img src="https://img.shields.io/badge/size-72.7%20MB-8957e5" alt="73.9 MB">
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-Freeware-24292f" alt="Freeware license"></a>
</p>

<p align="center">
  <a href="https://github.com/urlhearts/TopShelf/releases/latest">
    <img src="https://img.shields.io/badge/%E2%AC%87%20%E4%B8%8B%E8%BD%BD%20TopShelf%20v1.0.11-2ea44f?style=for-the-badge&logo=windows11&logoColor=white" height="44" alt="Download TopShelf v1.0.11">
  </a>
  &nbsp;
  <a href="./docs/USER-GUIDE.md">
    <img src="https://img.shields.io/badge/%F0%9F%93%96%20%E4%BD%BF%E7%94%A8%E6%8C%87%E5%8D%97-24292f?style=for-the-badge" height="44" alt="使用指南">
  </a>
</p>
<p align="center">
  <b>中文</b> &nbsp;|&nbsp; <a href="./README.en.md">English</a>
</p>


> **本仓库只发布已构建的 Windows 程序与使用资料，不提供源码；软件为免费使用（Freeware），不是开源项目。**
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
  <img src="./assets/readme/demo-shelf-v1.0.11.gif" width="720"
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

## 下载 v1.0.12

| 版本 | 适合场景 | 大小 | 下载 |
| :--- | :--- | ---: | :--- |
| **安装版**（推荐） | 日常长期使用，可选安装路径，自动创建桌面和开始菜单快捷方式，启动最快 | 76.51 MiB | [TopShelf-Setup-1.0.12.exe](https://github.com/urlhearts/TopShelf/releases/download/v1.0.12/TopShelf-Setup-1.0.12.exe) |
| **便携版** | 不想安装，单个 EXE 运行；每次启动需要先自解压 | 76.29 MiB | [TopShelf-1.0.12-portable.exe](https://github.com/urlhearts/TopShelf/releases/download/v1.0.12/TopShelf-1.0.12-portable.exe) |
| **ZIP 解压版** | 解压一次后直接运行 `TopShelf.exe`，适合绿色部署 | 102.87 MiB | [TopShelf-1.0.12-win-x64.zip](https://github.com/urlhearts/TopShelf/releases/download/v1.0.12/TopShelf-1.0.12-win-x64.zip) |

校验文件：[SHA256SUMS.txt](https://github.com/urlhearts/TopShelf/releases/download/v1.0.12/SHA256SUMS.txt)

### 下载慢？使用加速镜像

镜像只是转发本仓库 Release 文件，内容与官方一致；镜像服务可能限速、失效或临时不可用，**不替代官方源**。下载后请用 `SHA256SUMS.txt` 校验。

| 文件 | 推荐镜像 | 备用镜像 |
| :--- | :--- | :--- |
| 安装版 | [加速下载](https://gh.nxnow.top/https://github.com/urlhearts/TopShelf/releases/download/v1.0.12/TopShelf-Setup-1.0.12.exe) | [备用](https://gh-proxy.com/https://github.com/urlhearts/TopShelf/releases/download/v1.0.12/TopShelf-Setup-1.0.12.exe) |
| 便携版 | [加速下载](https://gh.nxnow.top/https://github.com/urlhearts/TopShelf/releases/download/v1.0.12/TopShelf-1.0.12-portable.exe) | [备用](https://gh-proxy.com/https://github.com/urlhearts/TopShelf/releases/download/v1.0.12/TopShelf-1.0.12-portable.exe) |
| ZIP 解压版 | [加速下载](https://gh.nxnow.top/https://github.com/urlhearts/TopShelf/releases/download/v1.0.12/TopShelf-1.0.12-win-x64.zip) | [备用](https://gh-proxy.com/https://github.com/urlhearts/TopShelf/releases/download/v1.0.12/TopShelf-1.0.12-win-x64.zip) |
| 校验文件 | [加速下载](https://gh.nxnow.top/https://github.com/urlhearts/TopShelf/releases/download/v1.0.12/SHA256SUMS.txt) | [备用](https://gh-proxy.com/https://github.com/urlhearts/TopShelf/releases/download/v1.0.12/SHA256SUMS.txt) |

### 应该选哪个？

- 大多数用户选 **安装版**。
- 需要随 U 盘携带或不想写安装信息，选 **便携版**。
- 希望解压即用、启动比单文件便携版更快，选 **ZIP 解压版**。

> Windows 构建目前没有 Authenticode 代码签名，首次运行可能出现"Windows 已保护你的电脑"或"未知发布者"。请先核对 SHA-256，再选择"更多信息 → 仍要运行"。

---

## 快速开始

1. 下载并运行安装版，或解压 ZIP 后运行 `TopShelf.exe`。
2. 首次启动：桌面宠物「多多」出现，并打开 8 章新手引导。
3. 按 `F3` 显示文件架，再按一次收起；也可以用顶部短横拖动它的位置。想换键？打开文件架菜单 →「设置」→ 点击「呼出文件架」一行，直接按下新组合（功能键如 `F8` 可单按，字母或数字需搭配 `Ctrl` / `Alt` / `Win`）。
4. 把任意文件、文件夹、快捷方式或应用拖进文件架；也可以按 `Ctrl + V` 把剪贴板里的图片直接存进文件架。
5. 双击第一格的 **TopShelf 文件夹**，查看 Windows 使用频率最高的 10 个文件。

---

## 常用快捷键

| 操作 | 快捷键 |
| :--- | :--- |
| 显示 / 收起文件架 | `F3`（默认，可在设置中修改） |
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
设置、文件架条目和图标缓存保存在 <code>%APPDATA%\topshelf</code>。卸载程序默认不会删除这份数据；需要彻底清理时手动删除该目录即可。
</details>

<details>
<summary><b>支持多显示器和高 DPI 吗？</b></summary>
<br>
支持。文件架会记住所在显示器与位置，在 100% / 125% / 150% / 200% 缩放下保持清晰。
</details>

---

## SHA-256 校验

在 PowerShell 中执行：

```powershell
Get-FileHash .\TopShelf-Setup-1.0.12.exe -Algorithm SHA256
```

将输出的哈希与 [SHA256SUMS.txt](https://github.com/urlhearts/TopShelf/releases/download/v1.0.12/SHA256SUMS.txt) 对照。三个文件的校验值也保存在仓库的 [checksums/SHA256SUMS.txt](checksums/SHA256SUMS.txt)。

```text
A160BD18EF10C9C1A440EC743D446601E13C5A74139E9C06D4A919E199027FE7  TopShelf-Setup-1.0.12.exe
8DFE996C38F02CFE4DB39B9AC6EA551115FA7889EDD9E8DE2F93649ADC2908A4  TopShelf-1.0.12-portable.exe
D9F641D679635E406CCB6297195FFDACD0BF6472A3E18A3A7A8104372E0DFD34  TopShelf-1.0.12-win-x64.zip
```

---

## 系统要求

- Windows 10 或 Windows 11，64 位
- 建议 4 GB 以上内存
- 约 400 MB 可用磁盘空间
- 不支持 Windows 7 / 8、32 位 Windows、macOS 和 Linux

---

## 隐私

TopShelf 不需要账号。文件索引、搜索、图标缓存和使用频率统计均在本地完成，不会把文件内容、文件列表或使用记录上传到开发者服务器。

详见 **[隐私说明](docs/PRIVACY.md)**。

---

## 版本说明

- 当前版本：**v1.0.12**
- 发布日期：**2026-12-14**
- 发行说明：[docs/RELEASE_NOTES.md](docs/RELEASE_NOTES.md)

---

## 许可与第三方组件

TopShelf 是免费软件（Freeware），可免费用于个人或商业用途，但不允许转售、重新打包或发布修改版；完整条款见 [LICENSE](LICENSE)。随程序分发的第三方组件和素材继续遵循各自许可，详见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。

