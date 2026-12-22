<p align="center">
  <img src="./assets/brand/icon.png" width="104" alt="TopShelf logo" />
</p>

<h1 align="center">TopShelf</h1>

<p align="center">
  <strong>按一下 <code>F3</code>，把 Windows 工作文件放到手边。</strong><br>
  一个切窗不消失、支持多区域、只存路径、免费无账号的本地文件架。
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Windows-10%20%7C%2011-0078D4?logo=windows11&logoColor=white" alt="Windows 10 / 11">
  <a href="https://github.com/urlhearts/TopShelf/releases/latest"><img src="https://img.shields.io/badge/release-v1.2.0-2ea44f" alt="Release v1.2.0"></a>
  <img src="https://img.shields.io/badge/size-72.5%20MB-8957e5" alt="72.5 MB">
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-Freeware-24292f" alt="Freeware license"></a>
</p>

<p align="center">
  <a href="https://github.com/urlhearts/TopShelf/releases/latest">
    <img src="https://img.shields.io/badge/%E2%AC%87%20%E4%B8%8B%E8%BD%BD%20TopShelf%20v1.2.0-2ea44f?style=for-the-badge&logo=windows11&logoColor=white" height="44" alt="Download TopShelf v1.2.0">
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
> 隐私说明见 [docs/PRIVACY.md](docs/PRIVACY.md)：文件内容、文件列表和 Windows 使用记录都只在本机读取，不上传。
> 官方下载在本仓库的 [Releases](https://github.com/urlhearts/TopShelf/releases) 提供；下方另列第三方加速镜像，下载后请用 `SHA256SUMS.txt` 校验。

---

## 一眼看懂 TopShelf

| ⚡ F3 呼出，切窗不消失 | 🗂️ 多区域，想放多少放多少 | 🔍 找文件不靠翻文件夹 | 🔒 免费、本地、无账号 |
| :--- | :--- | :--- | :--- |
| 半透明文件架固定在工作区右上角。点网页、输入、`Alt+Tab` 都不会自动收起；只有再次按 `F3`、点关闭或从托盘收起才会隐藏。 | 点顶部 `+` 最多新建 12 个自定义区域，每个区域可独立命名、配色和排序。每区 4 列网格自动换行，根架不限数量，超过 3 行在面板内滚动；只保存路径，不移动、不覆盖原文件。 | 中文、拼音全拼、拼音首字母、路径片段都能搜，结果最多 50 条；支持键盘操作与 `Space` 快速预览。 | 不注册账号、不收集遥测、不上传文件内容或文件列表；局域网互传不经过开发者服务器。 |

---

## 它是怎么工作的

<p align="center">
  <img src="./assets/readme/demo-shelf.gif" width="720"
    alt="旧版真实操作 GIF：按 F3 呼出 TopShelf，把文件拖进文件架，拖动两个图标交换位置，再按 F3 收起">
  <br>
  <sub>旧版真实操作演示（仅展示 F3 呼出、拖入、换位、收起），不是当前多区域 4 列版本的录屏</sub>
</p>

看不懂动画？四步就够了：

| 步骤 | 你做的事 | 会发生什么 |
| :---: | :--- | :--- |
| **1 呼出** | 在任何界面按一下 `F3` | 文件架从屏幕右上角出现，固定在最上层；不抢焦点，不打断你正在打的字 |
| **2 拖入** | 从桌面把文件、文件夹、`.exe`、压缩包直接拖进面板 | 面板整块高亮，松手即加入；只记录路径，原文件不移动、不复制 |
| **3 整理** | 每个区域独立 4 列排列，第 5 个换到第二行 | 拖动图标可在区域内排序，或直接拖到另一个区域完成转移；拖住区域标题栏可调整区域顺序，重启后仍会保留 |
| **4 收起** | 再按一次 `F3`，或点右上角 `×` | 面板整体隐藏，网页、输入框、滚动条立刻恢复正常，不留透明拦截层 |

> 它不是弹窗：点网页、滚动、输入、`Alt+Tab` 都不会让文件架消失——只有 `F3`、右上角 `×` 或托盘的「收起文件架」才会。

---

## 选中文件后，能直接做什么

按 `Tab` 或 `Ctrl + K` 打开动作栏。文件动作共 **5 个**：

| 动作 | 会发生什么 |
| :--- | :--- |
| **打开** | 用默认程序打开项目，或进入文件夹 |
| **在资源管理器中定位** | 打开资源管理器并选中该项目 |
| **复制路径** | 把完整路径复制到剪贴板 |
| **压缩为 ZIP** | 将选中项目压缩为 ZIP 压缩包 |
| **复制文件** | 把文件路径以 Windows 文件列表写入剪贴板，可粘贴到聊天、邮件或资源管理器；它不是 Windows 原生分享面板，也不会移动原文件 |

「固定到最前」用于调整文件架内的显示顺序，不改变磁盘上的文件。

批量打开、定位、复制路径、复制文件或压缩时会显示底部进度卡片。部分项目失败后会保留失败原因，并提供「重试失败项」；重试只处理失败项，不会重复打开成功项、重复生成已成功的 ZIP 或改写源文件。

---

## 和别的文件架，有什么不一样

| 能力 | **TopShelf** | 传统桌面分组工具 | 启动器 / 搜索工具 |
| :--- | :--- | :--- | :--- |
| 呼出方式 | `F3` 一键，面板按需出现 | 桌面分组常驻或双击 | 快捷键唤出搜索框 |
| 失焦行为 | **保持显示**，只有 `F3` / 关闭按钮 / 托盘命令能收起 | 依具体产品而定 | 通常选择后关闭 |
| 区域与容量 | **默认区 + 最多 12 个自定义区**，每区独立命名、配色与排序；4 列自动换行，根架不限数量 | 多区域通常面向整张桌面，按规则整理 | 不常驻展示文件 |
| 智能视图 | 第一格固定 **TopShelf 文件夹，显示最常用的 8 个文件** | 需要手动分组 | 有历史记录，但不常驻桌面 |
| 搜索 | 中文 / 拼音 / 路径；`ext:`、`in:` 与排除条件显示为可移除标签，最近搜索仅保存在本机 | 依具体产品而定 | 通常为独立窗口或命令面板 |
| 跨电脑传文件 | **同一私有局域网内拖到设备卡片，点对点互传** | 通常依赖云盘或共享文件夹 | 依具体产品而定 |
| 数据与账号 | **免费、无账号、不上传工作文件** | 依具体产品而定 | 依具体产品而定 |
| 桌面宠物 | 可选陪伴元素「多多」，与文件架解耦 | 无 | 无 |

更完整的选型说明见 **[同类工具怎么选](docs/COMPARISON.md)**。

---

## 同一 Wi-Fi，拖一下就过去（局域网互传）

两台都装了 TopShelf 的 Windows 电脑连在同一个 Wi-Fi / 局域网时，点文件架搜索按钮右侧的**局域网互传**按钮，会打开一个独立窗口；对方设备会出现在附近设备列表里。把文件、文件夹拖到设备卡片或窗口中间，就会把**副本**发过去。

- **v1.1.3 起默认开启，可一键关闭**：窗口顶栏的开关直接控制互传；关闭后立即停止监听端口与广播。用户保存过的关闭状态重启后仍保持。
- **无需验证码**：附近设备自动发现，点选即可发送；首次发送会在后台自动完成证书指纹与令牌握手，不弹配对码。
- **接收前必须确认**：收到发送请求时会自动弹出确认窗口，即使互传窗口没有打开也会出现；可逐个点击 `×` 排除不接收的文件，或点击「清空」取消整次接收。
- **多设备批量发送**：可同时选择多台设备，把同一批文件一次发送到所有选中设备；最多并行处理 3 台，更多任务自动排队，并分别在设备卡片显示进度。
- **队列与续传**：同一设备已有任务时，新任务会自动排队；窗口顶部显示当前任务、进度与排队数量，失败记录可点「重试」，并从接收端已写入的字节位置继续传输。
- **源文件不动**：发送端只读源文件；接收端只写接收目录里的新副本，同名文件自动加 `(2)`、`(3)` 后缀，绝不覆盖。
- **收到不执行**：收到的文件不会自动打开、运行或解压；可在「最近传输」中查看最近 50 条记录。
- **接收后加入 TopShelf**：默认开启，只把收到的文件加入 TopShelf 主区域作为引用；关闭后只保存到接收文件夹。
- **点对点传输**：只走 RFC1918 私有 IPv4 局域网，不经过开发者服务器，不需要账号和云盘。

---

## 下载 v1.2.0

| 版本 | 适合场景 | 大小 | 下载 |
| :--- | :--- | ---: | :--- |
| **安装版**（推荐） | 日常长期使用，可选安装路径，自动创建桌面和开始菜单快捷方式，启动最快 | 72.53 MiB | [TopShelf-Setup-1.2.0.exe](https://github.com/urlhearts/TopShelf/releases/download/v1.2.0/TopShelf-Setup-1.2.0.exe) |
| **便携版** | 不想安装，单个 EXE 运行；每次启动需要先自解压 | 72.32 MiB | [TopShelf-1.2.0-portable.exe](https://github.com/urlhearts/TopShelf/releases/download/v1.2.0/TopShelf-1.2.0-portable.exe) |
| **ZIP 解压版** | 解压一次后直接运行 `TopShelf.exe`，适合绿色部署 | 98.29 MiB | [TopShelf-1.2.0-win-x64.zip](https://github.com/urlhearts/TopShelf/releases/download/v1.2.0/TopShelf-1.2.0-win-x64.zip) |

校验文件：[SHA256SUMS.txt](https://github.com/urlhearts/TopShelf/releases/download/v1.2.0/SHA256SUMS.txt)

### 下载慢？使用加速镜像

镜像只是转发本仓库 Release 文件，内容与官方一致；镜像服务可能限速、失效或临时不可用，**不替代官方源**。下载后请用 `SHA256SUMS.txt` 校验。

| 文件 | 推荐镜像 | 备用镜像 |
| :--- | :--- | :--- |
| 安装版 | [加速下载](https://gh.nxnow.top/https://github.com/urlhearts/TopShelf/releases/download/v1.2.0/TopShelf-Setup-1.2.0.exe) | [备用](https://gh-proxy.com/https://github.com/urlhearts/TopShelf/releases/download/v1.2.0/TopShelf-Setup-1.2.0.exe) |
| 便携版 | [加速下载](https://gh.nxnow.top/https://github.com/urlhearts/TopShelf/releases/download/v1.2.0/TopShelf-1.2.0-portable.exe) | [备用](https://gh-proxy.com/https://github.com/urlhearts/TopShelf/releases/download/v1.2.0/TopShelf-1.2.0-portable.exe) |
| ZIP 解压版 | [加速下载](https://gh.nxnow.top/https://github.com/urlhearts/TopShelf/releases/download/v1.2.0/TopShelf-1.2.0-win-x64.zip) | [备用](https://gh-proxy.com/https://github.com/urlhearts/TopShelf/releases/download/v1.2.0/TopShelf-1.2.0-win-x64.zip) |
| 校验文件 | [加速下载](https://gh.nxnow.top/https://github.com/urlhearts/TopShelf/releases/download/v1.2.0/SHA256SUMS.txt) | [备用](https://gh-proxy.com/https://github.com/urlhearts/TopShelf/releases/download/v1.2.0/SHA256SUMS.txt) |

### 应该选哪个？

- 大多数用户选 **安装版**。
- 需要随 U 盘携带或不想写安装信息，选 **便携版**。
- 希望解压即用、启动比单文件便携版更快，选 **ZIP 解压版**。

> Windows 构建目前没有 Authenticode 代码签名，首次运行可能出现「Windows 已保护你的电脑」或「未知发布者」。请先核对 SHA-256，再选择「更多信息 → 仍要运行」。

---

## 快速开始

1. 下载并运行安装版，或解压 ZIP 后运行 `TopShelf.exe`。
2. 首次启动会打开新手引导；桌面宠物「多多」是可选的陪伴元素，不影响文件架使用。
3. 按 `F3` 显示文件架，再按一次收起；也可以用顶部短横拖动它的位置。想换键？打开文件架菜单 →「设置」→ 点击「呼出文件架」一行，直接按下新组合（功能键如 `F8` 可单按，字母或数字需搭配 `Ctrl` / `Alt` / `Win`）。
4. 把任意文件、文件夹、快捷方式或应用拖进文件架；也可以按 `Ctrl + V` 把剪贴板里的图片存成本地项目。
5. 双击第一格的 **TopShelf 文件夹**，查看 Windows 使用频率最高的 8 个文件（4 列 × 2 排）。
6. 想按项目分开整理？点文件架顶部的 `+` 新建区域；双击区域标签改名换色，拖住区域标题栏调整区域顺序，把文件拖到另一个区域即可转移。按住 `Ctrl` 点击其他可见区域中的条目可跨区域多选，再拖住任一选中项整组移动，或放到某个来源区域合并。
7. 想给同一局域网下的另一台电脑发文件？点击搜索按钮右侧的「局域网互传」，点选对方设备，或把文件直接拖到对方设备卡片即可。

---

## 常用快捷键

| 操作 | 快捷键 |
| :--- | :--- |
| 显示 / 收起文件架 | `F3`（可在设置中修改） |
| 搜索 | 点击文件架顶部的搜索图标 |
| 粘贴剪贴板图片 | `Ctrl + V` |
| 在文件架内移动焦点 | `↑` / `↓` / `←` / `→`、`Home` / `End` |
| 多选当前区域的条目 | `Ctrl + Space`、`Shift + 方向键`、`Ctrl + A` |
| 跨区域多选 | 按住 `Ctrl` 点击其他可见区域中的条目（不切换当前区域） |
| 打开选中文件 | `Enter` |
| 在资源管理器中定位 | `Shift + Enter` |
| 复制选中文件路径 | `Ctrl + Shift + C` |
| 打开动作栏 | 焦点在文件上时按 `Tab`，或随时按 `Ctrl + K` |
| 撤销上一步文件架操作 | `Ctrl + Z`（输入框内保留文本撤销） |
| 快速预览 | `Space` |
| 返回上一级或收起 | `Esc` |

`F3` 呼出时保持不抢焦点；文件架获得焦点后，可按 `Tab` 在工具栏与文件间移动，焦点在文件上时 `Shift + Tab` 返回工具栏、`Tab` 打开动作栏。

跨区域多选后，拖住任一选中项放到另一个区域，所有来源区域中的选中引用会整组移动；放到某个来源区域会合并到该区域，并自动去重。整个操作只修改区域成员关系，不移动、复制或删除磁盘上的原文件。

`Ctrl + Z` 可在 10 分钟内撤销最近一次加入引用、压缩、删除区域、调整区域顺序或跨区域移动（包括多来源整组移动与合并）。若相关区域后来又被改动，撤销会拒绝覆盖新内容，不会删除磁盘上的原文件。

固定的文件会排在最前，但仍可随时取消固定。完整说明见 **[使用指南](docs/USER-GUIDE.md)** 与 **[常见问题](docs/FAQ.md)**。

---

## 常见问题

<details>
<summary><b>安装后文件架是空的，正常吗？</b></summary>
<br>
正常。TopShelf 不预置任何示例文件，也不会把整个桌面的文件倒进来。手动拖入的项目会永久保留；第一格的 TopShelf 文件夹会在你日常使用电脑后，逐步显示出最常用的 8 个文件。
</details>

<details>
<summary><b>TopShelf 文件夹里的 8 个文件是怎么来的？</b></summary>
<br>
它们来自 Windows 本地的使用频率记录（程序启动次数 + 最近文档），覆盖所有文件类型，不只是应用。首次安装从零开始统计；第 9 名及以后不会进入这个文件夹，但仍然可以在文件架和搜索里找到。
</details>

<details>
<summary><b>局域网互传会把源文件移走吗？需要联网吗？</b></summary>
<br>
不会。发送端只读取源文件，接收端写入的是一份新副本；同名文件自动加序号，不覆盖。互传只在同一私有 IPv4 局域网内点对点进行，不经过开发者服务器，也不需要账号。功能默认开启，可在互传窗口顶栏随时一键关闭；关闭后立即停止监听端口与广播。
</details>

<details>
<summary><b>拖进文件架会把文件搬走吗？</b></summary>
<br>
不会。TopShelf 只保存路径引用，不移动、不复制、不改名源文件。删掉架上的条目，也只是删除引用。
</details>

<details>
<summary><b>按 Ctrl + V 粘贴的图片存到哪里？</b></summary>
<br>
图片会保存到 <code>%APPDATA%\topshelf\clipboard-images</code>，并作为新项目加入文件架；不会改动剪贴板里的原图。重复粘贴会生成带 <code>(2)</code>、<code>(3)</code> 后缀的新文件。
</details>

<details>
<summary><b>为什么 F3 打开后点网页不会自动关闭？</b></summary>
<br>
这是刻意设计。文件架是常驻工具，不是弹窗。只有再按 <code>F3</code>、点右上角关闭，或从托盘明确收起，它才会隐藏。这样你可以一边看网页一边把文件拖进去。
</details>

<details>
<summary><b>数据存在哪里？卸载会删除吗？</b></summary>
<br>
设置、文件架条目、剪贴板图片（<code>clipboard-images</code>）、互传记录和本地统计保存在 <code>%APPDATA%\topshelf</code>。卸载程序默认不会删除这份数据；需要彻底清理时手动删除该目录即可。
</details>

<details>
<summary><b>支持多显示器和高 DPI 吗？</b></summary>
<br>
支持。文件架会记住所在显示器与位置；文件架、搜索、设置、局域网互传与首次引导均在 100% / 125% / 150% / 200% 缩放以及浅色/深色主题下完成布局回归。互传与欢迎窗口在较小 DIP 工作区会自动居中收缩，不越出屏幕；休眠唤醒或显示器变化后会重新注册快捷键、恢复输入监听并清除卡住的拖拽状态。
</details>

---

## SHA-256 校验

在 PowerShell 中执行：

```powershell
Get-FileHash .\TopShelf-Setup-1.2.0.exe -Algorithm SHA256
```

将输出的哈希与 [SHA256SUMS.txt](https://github.com/urlhearts/TopShelf/releases/download/v1.2.0/SHA256SUMS.txt) 对照。三个文件的校验值也保存在仓库的 [checksums/SHA256SUMS.txt](checksums/SHA256SUMS.txt)。

```text
a2eb24b16c99400427943c7d5d82fe0e57fbb6b74711349d4463514095b9ff1e  TopShelf-Setup-1.2.0.exe
aa4c7a29aa9cc9811615de13b2af0e1c356a4fd0778d2180beb2e8d4646230d7  TopShelf-1.2.0-portable.exe
c7681c18ab4785f4ff05d90f7fa761ebc2147538127204e4d27a99774b7aa3bb  TopShelf-1.2.0-win-x64.zip
```

---

## 发布完整性与签名

当前正式版 **v1.2.0 尚未配置 Authenticode 代码签名**，SmartScreen 可能显示未知发布者；这只代表现状，不代表已签名或已通过微软认证。

三份发布资产的 SHA-256 已写入 [checksums/SHA256SUMS.txt](checksums/SHA256SUMS.txt)，并与 GitHub Release 附件中的 `SHA256SUMS.txt` 保持一致。下载后请先核对哈希，再决定是否运行。

---

## 系统要求

- Windows 10 或 Windows 11，64 位
- 建议 4 GB 以上内存
- 约 400 MB 可用磁盘空间
- 不支持 Windows 7 / 8、32 位 Windows 和 Linux

---

## 隐私

TopShelf 不需要账号。文件索引、搜索、图标缓存和使用频率统计均在本地完成，不会把文件内容、文件列表或使用记录上传到开发者服务器。

详见 **[隐私说明](docs/PRIVACY.md)**。

---

## 版本说明

- 当前版本：**v1.2.0**
- 发布日期：**2026-12-22**
- 本版重点：局域网接收确认与逐项筛选、多设备批量发送、设置窗口可拖动并记忆位置、快捷键卡片重设计、区域标题字形修复，以及更轻量的安装包
- 发行说明：[docs/RELEASE_NOTES.md](docs/RELEASE_NOTES.md)

---

## 许可与第三方组件

TopShelf 是免费软件（Freeware），可免费用于个人或商业用途，但不允许转售、商业再分发、修改版/重新打包、移除声明或冒充作者；完整条款见 [LICENSE](LICENSE)。v1.0.11 及更早版本曾按 MIT 许可发布，该历史许可不可撤回。随程序分发的第三方组件和素材继续遵循各自许可，详见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。
