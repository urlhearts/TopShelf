<p align="center">
  <img src="./assets/logo.svg" width="96" alt="TopShelf logo" />
</p>

<div align="center">
  <h1>TopShelf</h1>
  <p>把常用文件放在屏幕边缘，随手可取。</p>
  <p>Windows / macOS 桌面文件架与 KuroCat 桌面伙伴。</p>
</div>

TopShelf 是一个常驻桌面的轻量文件架。它默认收在屏幕边缘，鼠标靠近时展开；文件可以直接从系统拖入集合，也可以使用统一的搜索面板快速查找。内置的 KuroCat 桌面伙伴会响应键盘、鼠标和抚摸互动。

## 功能

- 顶部边缘自动收起与悬停唤出
- 将文件从系统直接拖入收件箱或指定集合
- 集合管理、文件移动、右键操作与文件缺失状态
- 统一的全局搜索，支持中文拼音
- TopShelf 最近使用文件集合
- 可拖动的 KuroCat 桌面伙伴
- 键盘、鼠标、抚摸和单击互动
- 全屏应用自动隐藏，退出全屏后恢复
- Windows x64 便携版打包

## 快速开始

需要 Node.js 22.12 或更高版本。

```bash
npm install
npm start
```

`npm start` 会先构建 KuroCat 宠物引擎，再启动 Electron。

## 构建 Windows 版本

```bash
npm run dist:win
```

构建产物位于：

```text
release/TopShelf-<version>-portable.exe
```

## 常用快捷键

| 操作 | 快捷键 |
| --- | --- |
| 显示或隐藏主搜索面板 | `Ctrl + Shift + Space` |
| 显示或隐藏顶部文件架 | 鼠标移动到屏幕顶部感应区 |

## 项目结构

```text
.
├── assets/                 # 图标、文件拖拽素材与宠物皮肤
├── scripts/                # KuroCat 宠物引擎构建脚本
├── src/
│   ├── main/               # Electron 主进程、存储与文件系统逻辑
│   ├── preload/            # 安全的 IPC 桥接
│   └── renderer/           # 主面板、悬浮架与桌面伙伴界面
└── vendor/kurocat/         # KuroCat Canvas 2D 引擎与素材
```

`src/renderer/kurocat/pet-engine.js` 是构建产物，不提交到仓库；运行 `npm run build:pet` 可重新生成。

## 开源许可

TopShelf 使用 [MIT License](./LICENSE)。

桌面伙伴基于 [KuroCat](https://github.com/qianyiai/KuroCat) 构建。KuroCat 及其素材继续遵循各自的 MIT 许可与归属要求，详见 [vendor/kurocat/LICENSE](./vendor/kurocat/LICENSE) 和 [assets/pets/ATTRIBUTION.md](./assets/pets/ATTRIBUTION.md)。

## 贡献

欢迎提交 Issue 或 Pull Request。提交前请先运行：

```bash
npm run build:pet
node --check src/renderer/pet.js
npm run dist:win
```
