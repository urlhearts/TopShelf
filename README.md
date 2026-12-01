<p align="center">
  <img src="./assets/logo.svg" width="112" alt="TopShelf logo" />
</p>

<div align="center">
  <h1>TopShelf</h1>
  <p>把常用文件放在屏幕边缘，让桌面伙伴陪你工作。</p>

  <p>
    <img src="https://img.shields.io/badge/Windows-10%20%7C%2011-0078D4?logo=windows11&logoColor=white" alt="Windows 10 and 11">
    <img src="https://img.shields.io/badge/macOS-source%20ready-111111?logo=apple&logoColor=white" alt="macOS source ready">
    <a href="https://github.com/urlhearts/TopShelf/releases/latest"><img src="https://img.shields.io/github/v/release/urlhearts/TopShelf?label=release" alt="Latest release"></a>
    <a href="./LICENSE"><img src="https://img.shields.io/github/license/urlhearts/TopShelf" alt="MIT License"></a>
  </p>

  <p>
    <a href="https://github.com/urlhearts/TopShelf/releases/download/v0.1.8/TopShelf-0.1.8-portable.exe">
      <img src="https://img.shields.io/badge/Download-Windows%20x64-2ea44f?style=for-the-badge&logo=windows11&logoColor=white" alt="Download TopShelf for Windows">
    </a>
    <a href="https://github.com/urlhearts/TopShelf/releases/latest">
      <img src="https://img.shields.io/badge/View-All%20Releases-24292f?style=for-the-badge&logo=github&logoColor=white" alt="View all releases">
    </a>
  </p>
</div>

TopShelf 是一套面向高频桌面工作的快捷文件架。文件、文件夹和最近使用内容都可以放在屏幕边缘，需要时唤出，不需要时自动收起。桌面伙伴与文件架共用 TopShelf 的产品界面、设置和桌面交互。

## 核心能力

- 屏幕顶部悬停唤出，离开后自动收起
- 从系统直接拖入文件，支持收件箱和指定集合
- 集合管理、跨集合移动、文件丢失状态与恢复操作
- 统一全局搜索，支持中文和拼音
- TopShelf 最近使用文件集合
- 可拖动桌面伙伴，响应键盘、鼠标、抚摸和单击
- 全屏应用自动隐藏，退出全屏后恢复
- Windows x64 便携版，无需安装

## Windows 下载

固定下载入口：

**[下载最新版 TopShelf for Windows](https://github.com/urlhearts/TopShelf/releases/latest)**

当前版本直接下载：

**[TopShelf 0.1.8 Windows x64 便携版](https://github.com/urlhearts/TopShelf/releases/download/v0.1.8/TopShelf-0.1.8-portable.exe)**

Windows 版本为单文件便携程序，下载后直接运行。发布资产会随 GitHub Releases 一同提供。

## 桌面伙伴

桌面伙伴是 TopShelf 的内置产品模块。TopShelf 自主完成产品界面、透明窗口管理、拖动与点击穿透、输入事件桥接、互动反馈、音频触发、设置同步和发布流程。文件架与桌面伙伴共享同一套桌面体验，不依赖外部客户端运行。

## 快速开始

需要 Node.js 22.12 或更高版本。

```bash
npm install
npm start
```

启动时会先构建桌面伙伴资源，再启动 Electron。

## 本地构建

构建 Windows x64 便携版：

```bash
npm run dist:win
```

构建产物位于：

```text
release/TopShelf-<version>-portable.exe
```

## 快捷键

| 操作 | 快捷键 |
| --- | --- |
| 显示或隐藏主搜索面板 | `Ctrl + Shift + Space` |
| 显示顶部文件架 | 鼠标移动到屏幕顶部感应区 |

## 项目结构

```text
.
├── assets/                     # 品牌、拖拽素材与桌面伙伴皮肤
├── scripts/                    # 桌面伙伴资源构建脚本
├── src/
│   ├── main/                   # Electron 主进程、存储与文件系统逻辑
│   ├── preload/                # 安全的 IPC 桥接
│   └── renderer/               # 主面板、悬浮架与桌面伙伴界面
├── vendor/companion-engine/    # 桌面伙伴运行时与素材
└── THIRD_PARTY_NOTICES.md      # 第三方组件许可声明
```

`src/renderer/companion/pet-engine.js` 是构建产物，不提交到仓库；运行 `npm run build:pet` 可重新生成。

## 开源许可

TopShelf 使用 [MIT License](./LICENSE)。随项目分发的第三方组件继续遵循其原始许可，具体版权与许可文本见 [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md)。

## 贡献

欢迎提交 Issue 或 Pull Request。提交前请运行：

```bash
npm run build:pet
node --check src/renderer/pet.js
npm run dist:win
```
