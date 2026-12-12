<p align="center">
  <img src="./assets/brand/icon.png" width="104" alt="TopShelf logo" />
</p>

<h1 align="center">TopShelf</h1>

<p align="center">
  <strong>按一下 <code>F3</code>，桌面上的文件和常用应用立刻排好队。</strong><br>
  一个不会乱跑的半透明文件架，和一只真的会陪着你的桌面猫猫「多多」。
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Windows-10%20%7C%2011-0078D4?logo=windows11&logoColor=white" alt="Windows 10 / 11">
  <a href="https://github.com/urlhearts/TopShelf/releases/latest"><img src="https://img.shields.io/badge/release-v1.0.10-2ea44f" alt="Release v1.0.10"></a>
  <img src="https://img.shields.io/badge/size-72.7%20MB-8957e5" alt="72.7 MB">
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-24292f" alt="MIT License"></a>
</p>

<p align="center">
  <a href="https://github.com/urlhearts/TopShelf/releases/latest">
    <img src="https://img.shields.io/badge/%E2%AC%87%20%E4%B8%8B%E8%BD%BD%20TopShelf%20v1.0.10-2ea44f?style=for-the-badge&logo=windows11&logoColor=white" height="44" alt="Download TopShelf v1.0.10">
  </a>
  &nbsp;
  <a href="./docs/USER-GUIDE.md">
    <img src="https://img.shields.io/badge/%F0%9F%93%96%20%E4%BD%BF%E7%94%A8%E6%8C%87%E5%8D%97-24292f?style=for-the-badge" height="44" alt="使用指南">
  </a>
</p>

<p align="center">
  <img src="./assets/readme/demo-welcome.gif" width="720" alt="TopShelf 新手引导动画：F3 呼出文件架、拖入文件、展开 TopShelf 高频文件夹">
  <br>
  <sub>↑ 真实运行画面：F3 呼出 → 拖入文件 → 展开 TopShelf 文件夹 → 右键环形菜单</sub>
</p>

> **本仓库只发布已构建的 Windows 程序与使用资料，不提供源码。**
> 官方下载在本仓库的 [Releases](https://github.com/urlhearts/TopShelf/releases) 提供；下方另列第三方加速镜像，下载后请用 `SHA256SUMS.txt` 校验。

---

## 一眼看懂 TopShelf

| ⚡ 按 `F3` 就来 | 🗂️ 想放多少放多少 | 🐾 一只真的会陪你的猫 | 🔍 找东西不用翻文件夹 |
| :--- | :--- | :--- | :--- |
| 半透明文件架固定在工作区右上角，点网页、输入、`Alt+Tab` 都不会自动消失，只有再按 `F3` 或点关闭才会收起。 | 5 列网格自动换行，超过 3 行在面板内滚动；根架不设数量上限，文件、文件夹、`.exe`、压缩包、脚本都能放。 | 多多有自己的动作、表情、环形菜单和键鼠互动；它和文件架的生命周期完全独立，`F3` 不会让它消失。 | 中文、拼音全拼、拼音首字母、路径片段都能搜；`Tab` / `Ctrl+K` 打开动作栏，`Space` 快速预览。 |

---

## 新手引导：8 章就上手

安装后第一次启动会打开一套带真实动画的新手引导，不需要看说明书也知道下一步做什么。

<p align="center">
  <img src="./assets/readme/onboarding.png" width="860" alt="TopShelf 新手引导：认识多多、F3 呼出、拖入文件、文件夹管理、环形菜单、动作互动">
</p>

| 章节 | 你会学到 |
| :--- | :--- |
| **01 认识多多** | 一只住在桌面右下角的小猫，会陪你工作。 |
| **02 F3 呼出货架** | `F3` 是唯一的键盘开关，点网页也不会自动关闭。 |
| **03 拖文件进架** | 任意文件都能拖入，只建立引用，不动源文件。 |
| **04 文件夹展开** | 第一格固定是 TopShelf 文件夹，里面是 Windows 最常用的 10 个文件。 |
| **05 右键环形菜单** | 在多多身上右键，七个贴纸围成一圈。 |
| **06 动作与互动** | 伸懒腰、踩奶、击掌、红点追逐，都能点播。 |
| **07 吸附与位置** | 拖动顶部短横移动文件架；多多也能贴着屏幕边缘。 |
| **08 键盘与工作陪伴** | 你打字，它眨眼；你忙碌，它安静地陪着。 |

---

## 它是怎么工作的

<p align="center">
  <img src="./assets/readme/demo-shelf.gif" width="720" alt="TopShelf 文件架真实操作：空架、拖入应用、自动换行、搜索、深浅主题">
  <br>
  <sub>空架 → 拖入 10 个应用 → 自动换行 → 搜索 —— 全部是真实运行画面</sub>
</p>

### 1. `F3` 呼出，像抽屉一样顺手

文件架默认收起，按 `F3` 从右侧滑出；再按一次收起。它不会因为鼠标点到网页、你在网页里输入、切到别的应用就偷偷关闭 —— 这是刻意的设计。收起后不会留下透明窗口挡住点击。

### 2. 第一格永远是 TopShelf 文件夹

<p align="center">
  <img src="./assets/readme/shelf-filled.png" width="760" alt="TopShelf 文件架：第一格是 TopShelf 文件夹，后面是应用与文件">
</p>

- **根架**：你手动拖进来的文件、文件夹、应用，全部永久保留，想放多少放多少。
- **TopShelf 文件夹**：双击打开，只显示 **Windows 全局使用频率最高的 10 个文件**。它统计的是你整台电脑上的真实使用习惯，而不是"在这个软件里点过几次"。
- 首次安装从零开始统计，不会导入历史记录；已有本地存档的用户会继续沿用。

### 3. 拖进来，只是记个位置

把文件拖到文件架上，TopShelf 只记录它的路径引用，**不会移动、不会复制、不会改名**。删掉架上的条目也只是删引用，源文件还在原来的地方。反过来，把条目从文件架拖回桌面或资源管理器，同样不会复制文件。

### 4. 搜得到，也看得到

<p align="center">
  <img src="./assets/readme/shelf-search.png" width="700" alt="TopShelf 搜索：输入 chrome 直接定位 Google Chrome">
</p>

- 顶部搜索支持中文、拼音全拼、首字母和路径片段。
- 文件与应用使用 Windows 原生图标，`.exe` / `.lnk` 的图标与资源管理器一致。
- 图片和文档会显示缩略图，找图不用逐个打开。

### 5. 两套主题，随心切换

<table align="center">
  <tr>
    <td align="center"><img src="./assets/readme/theme-white.png" width="360" alt="TopShelf 白色主题"><br><sub>白色 · 半透明</sub></td>
    <td align="center"><img src="./assets/readme/theme-dark.png" width="360" alt="TopShelf 黑色主题"><br><sub>黑色 · 半透明</sub></td>
  </tr>
</table>

面板颜色和透明度都可以在设置里调整，重启后保持。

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

### 我们坚持的几件事

- **不抢焦点**：`F3` 打开后，你仍然可以正常点击网页、滚动、输入。
- **不碰你的文件**：拖入、拖出、删除条目都只操作引用。
- **不偷偷联网**：文件索引、搜索、图标缓存、使用频率统计全部在本地完成。
- **不牺牲桌宠**：文件架的显示与隐藏，永远不会调用桌宠的 show / hide 或重建它。
- **中文优先**：拼音和首字母搜索是默认能力，不是插件。

---

## 下载 v1.0.10

| 版本 | 适合场景 | 大小 | 下载 |
| :--- | :--- | ---: | :--- |
| **安装版**（推荐） | 日常长期使用，可选安装路径，自动创建桌面和开始菜单快捷方式，启动最快 | 72.74 MiB | [TopShelf-Setup-1.0.10.exe](https://github.com/urlhearts/TopShelf/releases/download/v1.0.10/TopShelf-Setup-1.0.10.exe) |
| **便携版** | 不想安装，单个 EXE 运行；每次启动需要先自解压 | 72.53 MiB | [TopShelf-1.0.10-portable.exe](https://github.com/urlhearts/TopShelf/releases/download/v1.0.10/TopShelf-1.0.10-portable.exe) |
| **ZIP 解压版** | 解压一次后直接运行 `TopShelf.exe`，适合绿色部署 | 98.79 MiB | [TopShelf-1.0.10-win-x64.zip](https://github.com/urlhearts/TopShelf/releases/download/v1.0.10/TopShelf-1.0.10-win-x64.zip) |

校验文件：[SHA256SUMS.txt](https://github.com/urlhearts/TopShelf/releases/download/v1.0.10/SHA256SUMS.txt)

### 下载慢？使用加速镜像

镜像只是转发本仓库 Release 文件，内容与官方一致；镜像服务可能限速、失效或临时不可用，**不替代官方源**。下载后请用 `SHA256SUMS.txt` 校验。

| 文件 | 推荐镜像 | 备用镜像 |
| :--- | :--- | :--- |
| 安装版 | [加速下载](https://gh.nxnow.top/https://github.com/urlhearts/TopShelf/releases/download/v1.0.10/TopShelf-Setup-1.0.10.exe) | [备用](https://gh-proxy.com/https://github.com/urlhearts/TopShelf/releases/download/v1.0.10/TopShelf-Setup-1.0.10.exe) |
| 便携版 | [加速下载](https://gh.nxnow.top/https://github.com/urlhearts/TopShelf/releases/download/v1.0.10/TopShelf-1.0.10-portable.exe) | [备用](https://gh-proxy.com/https://github.com/urlhearts/TopShelf/releases/download/v1.0.10/TopShelf-1.0.10-portable.exe) |
| ZIP 解压版 | [加速下载](https://gh.nxnow.top/https://github.com/urlhearts/TopShelf/releases/download/v1.0.10/TopShelf-1.0.10-win-x64.zip) | [备用](https://gh-proxy.com/https://github.com/urlhearts/TopShelf/releases/download/v1.0.10/TopShelf-1.0.10-win-x64.zip) |
| 校验文件 | [加速下载](https://gh.nxnow.top/https://github.com/urlhearts/TopShelf/releases/download/v1.0.10/SHA256SUMS.txt) | [备用](https://gh-proxy.com/https://github.com/urlhearts/TopShelf/releases/download/v1.0.10/SHA256SUMS.txt) |

### 应该选哪个？

- 大多数用户选 **安装版**。
- 需要随 U 盘携带或不想写安装信息，选 **便携版**。
- 希望解压即用、启动比单文件便携版更快，选 **ZIP 解压版**。

> Windows 构建目前没有 Authenticode 代码签名，首次运行可能出现"Windows 已保护你的电脑"或"未知发布者"。请先核对 SHA-256，再选择"更多信息 → 仍要运行"。

---

## 快速开始

1. 下载并运行安装版，或解压 ZIP 后运行 `TopShelf.exe`。
2. 首次启动：桌面宠物「多多」出现，并打开 8 章新手引导。
3. 按 `F3` 显示文件架，再按一次收起；也可以用顶部短横拖动它的位置。
4. 把任意文件、文件夹、快捷方式或应用拖进文件架。
5. 双击第一格的 **TopShelf 文件夹**，查看 Windows 使用频率最高的 10 个文件。

---

## 常用快捷键

| 操作 | 快捷键 |
| :--- | :--- |
| 显示 / 收起文件架 | `F3` |
| 搜索 | 点击文件架顶部的搜索图标 |
| 文件架内选择 | `↑` / `↓` |
| 打开选中文件 | `Enter` |
| 在资源管理器中定位 | `Shift + Enter` |
| 复制选中文件路径 | `Ctrl + Shift + C` |
| 打开动作栏 | `Tab` / `Ctrl + K` |
| 快速预览 | `Space` |
| 返回上一级或收起 | `Esc` |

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
Get-FileHash .\TopShelf-Setup-1.0.10.exe -Algorithm SHA256
```

将输出的哈希与 [SHA256SUMS.txt](https://github.com/urlhearts/TopShelf/releases/download/v1.0.10/SHA256SUMS.txt) 对照。三个文件的校验值也保存在仓库的 [checksums/SHA256SUMS.txt](checksums/SHA256SUMS.txt)。

```text
099DD9439E274A0BED38D72B8C4BD6A656DF1C8E75EA8B681FB46C62E4C52A1B  TopShelf-Setup-1.0.10.exe
7359B4D0E95C9545BE526B14C0730B6EEC887FB92B02A6CC282F5B5D6FE2C9DB  TopShelf-1.0.10-portable.exe
CEDBED697E39F1AB538B35878BF838BE2442EB971B04389004F4B810A36DFBEA  TopShelf-1.0.10-win-x64.zip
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

- 当前版本：**v1.0.10**
- 发布日期：**2026-12-12**
- 发行说明：[docs/RELEASE_NOTES.md](docs/RELEASE_NOTES.md)

---

## 许可与第三方组件

TopShelf 使用 [MIT License](LICENSE) 发布。随程序分发的第三方组件和素材继续遵循各自许可，详见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。