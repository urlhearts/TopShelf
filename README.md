<p align="center">
  <img src="./assets/brand/icon.png" width="116" alt="TopShelf logo" />
</p>

<div align="center">
  <h1>TopShelf</h1>
  <p>按 <code>F3</code> 随手唤出的桌面文件架，还有一只住在桌面上的多多。</p>

  <p>
    <img src="https://img.shields.io/badge/Windows-10%20%7C%2011-0078D4?logo=windows11&logoColor=white" alt="Windows 10 and 11">
    <a href="https://github.com/urlhearts/TopShelf/releases/latest"><img src="https://img.shields.io/badge/release-v1.0.0-2ea44f" alt="Release v1.0.0"></a>
    <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-24292f" alt="MIT License"></a>
  </p>

  <p>
    <a href="https://github.com/urlhearts/TopShelf/releases/latest">
      <img src="https://img.shields.io/badge/Download-TopShelf%20v1.0.0-2ea44f?style=for-the-badge&logo=windows11&logoColor=white" alt="Download TopShelf v1.0.0">
    </a>
  </p>
</div>

> **本仓库仅用于发布已构建的 Windows 程序和使用资料，不提供源码。**
>
> 官方下载通过本仓库的 [Releases](https://github.com/urlhearts/TopShelf/releases) 提供；下方另列第三方加速镜像，仅用于改善部分地区访问速度。下载后请使用 `SHA256SUMS.txt` 校验文件完整性。

TopShelf 是一个 Windows 桌面文件架：把常用文件、文件夹、快捷方式和应用固定在一个半透明面板中，按 `F3` 显示或收起。默认还会启动桌面宠物「多多」，它独立于文件架运行，`F3` 的显示与收起不会影响宠物可见性、位置和动画。

![TopShelf 文件架](assets/screenshots/shelf-empty.png)


## 下载 v1.0.0

| 版本 | 适合场景 | 大小 | 下载 |
| --- | --- | ---: | --- |
| **安装版** | 日常长期使用，自动创建桌面和开始菜单快捷方式，启动最快 | 79.61 MiB | [TopShelf-Setup-1.0.0.exe](https://github.com/urlhearts/TopShelf/releases/download/v1.0.0/TopShelf-Setup-1.0.0.exe) |
| **便携版** | 不想安装，单个 EXE 运行；每次启动需要先自解压 | 79.40 MiB | [TopShelf-1.0.0-portable.exe](https://github.com/urlhearts/TopShelf/releases/download/v1.0.0/TopShelf-1.0.0-portable.exe) |
| **ZIP 解压版** | 解压一次后直接运行 `TopShelf.exe`，适合绿色部署 | 108.05 MiB | [TopShelf-1.0.0-win-x64.zip](https://github.com/urlhearts/TopShelf/releases/download/v1.0.0/TopShelf-1.0.0-win-x64.zip) |

校验文件：[SHA256SUMS.txt](https://github.com/urlhearts/TopShelf/releases/download/v1.0.0/SHA256SUMS.txt)

### 下载慢？使用加速镜像

如果 GitHub 直链在部分地区速度较慢，可使用下面的第三方加速镜像。镜像只是转发本仓库 Release 文件，文件内容与官方一致；镜像服务可能限速、失效或临时不可用，**不替代官方源**。下载后请用 SHA256SUMS.txt 校验。

| 文件 | 推荐镜像 | 备用镜像 |
| --- | --- | --- |
| 安装版 | [加速下载](https://gh.nxnow.top/https://github.com/urlhearts/TopShelf/releases/download/v1.0.0/TopShelf-Setup-1.0.0.exe) | [备用](https://gh-proxy.com/https://github.com/urlhearts/TopShelf/releases/download/v1.0.0/TopShelf-Setup-1.0.0.exe) |
| 便携版 | [加速下载](https://gh.nxnow.top/https://github.com/urlhearts/TopShelf/releases/download/v1.0.0/TopShelf-1.0.0-portable.exe) | [备用](https://gh-proxy.com/https://github.com/urlhearts/TopShelf/releases/download/v1.0.0/TopShelf-1.0.0-portable.exe) |
| ZIP 解压版 | [加速下载](https://gh.nxnow.top/https://github.com/urlhearts/TopShelf/releases/download/v1.0.0/TopShelf-1.0.0-win-x64.zip) | [备用](https://gh-proxy.com/https://github.com/urlhearts/TopShelf/releases/download/v1.0.0/TopShelf-1.0.0-win-x64.zip) |
| SHA-256 校验文件 | [加速下载](https://gh.nxnow.top/https://github.com/urlhearts/TopShelf/releases/download/v1.0.0/SHA256SUMS.txt) | [备用](https://gh-proxy.com/https://github.com/urlhearts/TopShelf/releases/download/v1.0.0/SHA256SUMS.txt) |

> 截至 2026-12-11，推荐镜像 gh.nxnow.top 实测可返回与官方完全一致的文件内容。若镜像打不开或速度仍慢，请使用上方的 GitHub 官方链接。

### 应该选哪个？

- 大多数用户选 **安装版**。
- 需要随 U 盘携带或不想写安装信息，选 **便携版**。
- 希望解压即用、启动比单文件便携版更快，选 **ZIP 解压版**。

> Windows 构建目前没有 Authenticode 代码签名，首次运行可能出现 “Windows 已保护你的电脑” 或“未知发布者”。请核对 SHA-256 后，选择“更多信息 → 仍要运行”。


## 快速开始

1. 下载并运行安装版，或解压 ZIP 后运行 `TopShelf.exe`。
2. 启动后桌面宠物「多多」默认出现。
3. 按 `F3` 显示文件架，再按一次收起。
4. 将任意文件、文件夹、快捷方式或应用直接拖入文件架。
5. 第一格固定为 **TopShelf 文件夹**，双击可查看按 Windows 使用频率整理的常用文件。

![TopShelf 文件夹](assets/screenshots/topshelf-folder.png)


## 核心功能

- **F3 文件架**：固定在工作区右上角，快速显示与收起；点击网页、输入或切换应用不会自动关闭。
- **Fences 风格网格**：5 列图标布局，按文件数量自动换行，超过可视行数后在面板内滚动。
- **任意文件拖入**：文件、文件夹、`.exe`、快捷方式、压缩包、脚本和无扩展名文件均可添加；只建立引用，不移动、不复制源文件。
- **TopShelf 文件夹**：根据 Windows 本地使用频率展示最常用文件；首次安装从零开始记录，不导入历史统计。
- **原生应用图标**：应用和快捷方式使用 Windows 原生图标，显示效果与资源管理器一致。
- **统一搜索**：支持中文、拼音全拼、拼音首字母、路径片段和常用搜索语法。
- **文件操作**：打开、在资源管理器中定位、复制路径、压缩为 ZIP、复制文件用于分享。
- **动作栏与预览**：`Tab` / `Ctrl + K` 打开动作栏，`Space` 快速预览选中文件。
- **拖出与排序**：支持把文件从文件架拖回桌面或资源管理器，也支持在文件架内交换位置。
- **主题与透明度**：可切换深色、浅色主题并调整面板透明度。
- **桌面宠物默认启动**：多多有独立动作、菜单和互动；文件架显示状态与宠物生命周期完全独立。
- **多显示器与 DPI**：支持不同缩放比例和多屏工作区。


## 常用快捷键

| 操作 | 快捷键 |
| --- | --- |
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


## SHA-256 校验

在 PowerShell 中执行：

```powershell
Get-FileHash .\TopShelf-Setup-1.0.0.exe -Algorithm SHA256
```

将输出的哈希与 [SHA256SUMS.txt](https://github.com/urlhearts/TopShelf/releases/download/v1.0.0/SHA256SUMS.txt) 对照。三个文件的校验值也保存在仓库的 [checksums/SHA256SUMS.txt](checksums/SHA256SUMS.txt)。

```text
2BA0974DA3F04334C4C87EB6529CCFD342B203B7016D889952AFE5CF181C8BF5  TopShelf-Setup-1.0.0.exe
8E220FFB4E4DD6D229B175088A426CC594FA4E8D285AB155B41A53AA331616B1  TopShelf-1.0.0-portable.exe
BFED6FB133B284FA68BF9564056AD299B030FC4DEEA69AC8CDF42D23D6AC2147  TopShelf-1.0.0-win-x64.zip
```


## 系统要求

- Windows 10 或 Windows 11，64 位
- 建议 4 GB 以上内存
- 约 400 MB 可用磁盘空间
- 不支持 Windows 7 / 8、32 位 Windows、macOS 和 Linux


## 隐私

TopShelf 不需要账号。文件索引、搜索、图标缓存和使用频率统计均在本地完成，不会把文件内容、文件列表或使用记录上传到开发者服务器。

详见 **[隐私说明](docs/PRIVACY.md)**。


## 版本说明

- 当前版本：**v1.0.0**
- 发布日期：**2026-12-11**
- 发行说明：[docs/RELEASE_NOTES.md](docs/RELEASE_NOTES.md)


## 许可与第三方组件

TopShelf 使用 [MIT License](LICENSE) 发布。随程序分发的第三方组件和素材继续遵循各自许可，详见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。
