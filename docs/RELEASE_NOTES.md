# TopShelf v1.0.0

发布日期：2026-12-11

这是 TopShelf 的首个正式公开版本，也是本仓库的第一个 Release。

## 发布内容

- F3 呼出的 Fences 风格桌面文件架
- 固定 TopShelf 智能文件夹
- 任意文件拖入、拖出和排序
- Windows 原生文件与应用图标
- 中文、拼音和路径搜索
- 文件动作栏、快速预览和快捷键
- 深色/浅色主题与透明度设置
- 默认启动的桌面宠物「多多」
- Windows 10/11 x64 安装版、ZIP 版和单文件便携版

## 首次公开版本说明

- 安装后的 TopShelf 初始为空，不预置示例文件。
- Windows 使用频率统计从安装后开始累计；已有本地存档的用户会继续使用原记录。
- 桌面宠物默认开启。
- 本仓库只分发已构建程序和用户资料，不提供源码。
- Windows 程序暂未进行 Authenticode 代码签名，SmartScreen 可能显示未知发布者。

## 安装包

| 文件 | 字节大小 | SHA-256 |
| --- | ---: | --- |
| TopShelf-Setup-1.0.0.exe | 83,480,743 | `2BA0974DA3F04334C4C87EB6529CCFD342B203B7016D889952AFE5CF181C8BF5` |
| TopShelf-1.0.0-portable.exe | 83,256,528 | `8E220FFB4E4DD6D229B175088A426CC594FA4E8D285AB155B41A53AA331616B1` |
| TopShelf-1.0.0-win-x64.zip | 113,303,258 | `BFED6FB133B284FA68BF9564056AD299B030FC4DEEA69AC8CDF42D23D6AC2147` |

## 下载镜像

GitHub 直链在部分地区可能较慢，可使用第三方加速镜像（文件仍来自本 Release）：

- 安装版：[加速下载](https://gh.nxnow.top/https://github.com/urlhearts/TopShelf/releases/download/v1.0.0/TopShelf-Setup-1.0.0.exe)
- 便携版：[加速下载](https://gh.nxnow.top/https://github.com/urlhearts/TopShelf/releases/download/v1.0.0/TopShelf-1.0.0-portable.exe)
- ZIP 解压版：[加速下载](https://gh.nxnow.top/https://github.com/urlhearts/TopShelf/releases/download/v1.0.0/TopShelf-1.0.0-win-x64.zip)
- SHA-256 校验文件：[加速下载](https://gh.nxnow.top/https://github.com/urlhearts/TopShelf/releases/download/v1.0.0/SHA256SUMS.txt)

镜像由第三方提供，可能限速或失效；下载后请用 SHA256SUMS.txt 校验 SHA-256。
## 已知说明

- 单文件便携版每次启动需要自解压，启动速度慢于安装版和 ZIP 版。
- 未签名的 EXE 可能触发 SmartScreen，这是 Windows 对未知发布者的常规提示。
- 如遇到问题，请附上 Windows 版本、TopShelf 版本和复现步骤提交 Issue。