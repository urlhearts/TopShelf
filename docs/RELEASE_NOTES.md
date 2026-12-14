# TopShelf 发行说明

## v1.0.13 — 2026-12-14

本版本只做一件事：修复自动更新在部分网络（尤其国内直连）下持续失败的问题。

### 修复

- **自动更新检查失败**：electron-updater 的 GitHub provider 会先请求 `https://github.com/urlhearts/TopShelf/releases.atom` 解析最新版本。实测该端点在国内直连会被重置（约 20 秒后 `ERR_CONNECTION_RESET`），导致每次检查都失败。现已切换为 generic provider，直接读取 `https://github.com/urlhearts/TopShelf/releases/latest/download/latest.yml`，不再访问 `releases.atom`。
- 新增单元测试锁定更新源契约：`build.publish` 必须是 generic + `releases/latest/download`，防止以后回退到依赖 atom 的 provider。

### 变更

- 版本号 1.0.13。除此之外与 1.0.12 完全一致：文件架、桌宠、F3 可见性契约、语言、主题、数据格式均未改动。

### 验证

- 单元测试：632 项全部通过（含新增的更新源契约测试）。
- 桌宠冻结校验：169 个文件与基线一致。
- 按要求本轮不运行 E2E。

### 已知限制

- Windows 构建未做 Authenticode 签名，首次运行可能出现 SmartScreen「未知发布者」提示，请先核对 SHA-256。
- 更新检查仍要求 `github.com` 与 `release-assets.githubusercontent.com` 可达；完全断网时静默失败，只写诊断日志。

### 下载

| 版本 | 文件 | 大小 |
| :--- | :--- | ---: |
| 安装版 | `TopShelf-Setup-1.0.13.exe` | 80,223,504 字节 |
| 便携版 | `TopShelf-1.0.13-portable.exe` | 79,999,238 字节 |
| ZIP | `TopShelf-1.0.13-win-x64.zip` | 107,865,641 字节 |

SHA-256 见 Release 附件中的 `SHA256SUMS.txt`。

### macOS 版（同一版本号，M0 首个可安装版本）

- **菜单栏应用**：默认不显示 Dock 图标，菜单里可打开「显示 Dock 图标」，选择会被记住。
- **默认快捷键 `⌥ Space`**：可在设置里改成别的组合。
- **中英文界面同步**：跟随系统语言，可在设置中切换。
- **构建**：GitHub Actions 在 macOS runner 上分别产出 Apple Silicon（arm64）与 Intel（x64）的 DMG + ZIP，并逐个校验 Mach-O 架构、Koffi / uiohook 原生模块、`Info.plist`、`app.asar`、DMG 与 ZIP 完整性。
- **签名**：无 Apple Developer 账号，产物未签名、未公证，首次打开需按 README 的 Gatekeeper 步骤手动放行。
- **不在本次范围**：Mac App Store、自动更新、macOS 使用频率统计（智能文件夹暂不自动填充）。这些留待后续版本。
## v1.0.12 — 2026-12-14

本版本重点补齐面向海外用户与长期维护所需的基础设施，同时保持文件架、桌宠与 F3 可见性契约不变。

### 新增

- **英文界面**：新增「跟随系统 / 中文 / English」语言设置。文件架、设置页、托盘菜单、新手引导、预览窗口、关于窗口、右键菜单、Toast 与错误提示均已接入统一词典，共 287 条文案；用户文件名与搜索结果名保持原文，不做翻译。
- **自动更新（安装版）**：启动约 8 秒后检查更新，此后每 6 小时检查一次。下载完成后托盘出现「退出并安装更新」。便携版与开发环境自动禁用；可用 `TOPSHELF_DISABLE_UPDATER=1` 临时关闭。检查失败只写入诊断日志，不弹出错误框。
- **winget 清单**：新增 `scripts/write-winget-manifest.cjs`，可生成 1.0.12 的 winget-pkgs 三件套清单。清单已生成，尚未提交上游仓库。

### 变更

- **许可证调整为 Freeware**：自 1.0.12 起，项目使用免费闭源许可，允许个人与商业使用，但禁止转售、再分发与反向工程。1.0.11 及更早版本已按 MIT 发布，其授权无法撤回。
- **隐私说明**：恢复并完善 `docs/PRIVACY.md`。文件索引、搜索、图标缓存与使用频率统计全部在本地完成，不上传文件内容、文件列表或使用记录。
- **README**：中英文 README 同步更新到 1.0.12，补充隐私、许可与下载校验信息。

### 修复

- 修正托盘菜单标签接入多语言后导致的单元测试断言失败。

### 验证

- 单元测试：631 项全部通过。
- 桌宠冻结校验：169 个文件与基线一致。
- 开发模式与 portable 启动冒烟：进程存活，日志无 error，portable 自动更新正确禁用。
- 按要求本轮未运行 E2E。

### 已知限制

- Windows 构建未做 Authenticode 代码签名，首次运行可能触发 SmartScreen「未知发布者」提示，请先核对 SHA-256。
- 自动更新的在线链路需要正式公开 Release 后才能完整验证。
- winget 清单尚未提交到 winget-pkgs。

### 下载

| 版本 | 文件 | 大小 |
| :--- | :--- | ---: |
| 安装版 | `TopShelf-Setup-1.0.12.exe` | 80,222,884 字节 |
| 便携版 | `TopShelf-1.0.12-portable.exe` | 79,998,659 字节 |
| ZIP 解压版 | `TopShelf-1.0.12-win-x64.zip` | 107,865,608 字节 |

SHA-256 见 `release/SHA256SUMS.txt` 或仓库 `checksums/SHA256SUMS.txt`。
