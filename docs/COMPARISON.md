# TopShelf 与同类工具怎么选

> 本文基于各产品的公开定位整理，只做场景与取舍说明，不评价具体版本的优劣。竞品功能、价格、平台与许可可能变化，请以各自官网当前页面为准。

## 一句话定位

**TopShelf 是给 Windows 10/11 用的常驻文件架：按 `F3` 呼出，切窗不消失，只保存路径，不需要账号，也不上传工作文件。**

它擅长解决「手边这一批文件放哪里」的问题：默认区之外还能按项目创建最多 12 个自定义区域。它是按需呼出的多区域文件架，不是接管整张桌面的分区工具，也不是全盘搜索器或跨平台云盘。

## 和几类常见产品的关系

| 类型 | 代表产品 | 通常擅长什么 | TopShelf 的取舍 |
| :--- | :--- | :--- | :--- |
| 拖放文件架 | Dropover、Yoink、Dropshelf | 把文件暂时放到架子上，再跨窗口或跨应用处理 | TopShelf 在 Windows 上用 `F3` 按需呼出、失焦不消失，把高频文件、搜索和 5 个常用动作放在同一面板 |
| 桌面分区整理 | Stardock Fences、Coodesker、腾讯桌面整理 | 把桌面图标长期分组、分区和美化 | TopShelf 支持多区域标签、命名、配色与独立排序，但只管理拖入文件架的引用，不接管整个桌面 |
| 多合一桌面面板 | Unclutter、Dropzone | 文件架、剪贴板、笔记、快捷动作集合在一个入口 | TopShelf 不扩展成剪贴板管家、笔记或插件市场，重点是文件架本身 |
| 局域网互传 | LocalSend | 跨平台、点对点的局域网文件分享 | TopShelf 的互传面向已安装 TopShelf 的 Windows 电脑，是文件架里的辅助能力；无需验证码，但接收端必须确认，不经过开发者服务器 |
| 文件搜索 / 启动器 | Everything、Listary、PowerToys Run、Raycast | 全盘索引、快速启动、命令面板与扩展生态 | TopShelf 搜索的是文件架与本地索引里的项目，不替代全盘搜索工具或通用启动器 |
| 桌面宠物 | VPet 等 | 角色陪伴、互动和社区内容 | TopShelf 的「多多」是可选辅助元素，默认不会抢走文件架的主定位 |

## 按需求选

- **想要一个按 `F3` 出现、切窗不消失、只收当前工作文件的 Windows 文件架**：选 TopShelf。
- **想把文件架按项目分成多个区域**：选 TopShelf，点顶部 `+` 最多建 12 个自定义区。
- **想把整个 Windows 桌面图标按区域长期分组、配合规则与主题管理**：更适合 Fences、Coodesker 或同类桌面整理工具。
- **想按文件名、内容和系统范围搜整台电脑**：更适合 Everything、Listary 或系统搜索。
- **想用键盘启动应用并扩展大量插件**：更适合 PowerToys Run、Raycast 或同类启动器。
- **想在 Windows、macOS、Android、iOS 之间互传**：更适合 LocalSend 等跨平台方案。
- **想长期养桌面角色、收集动作和装扮**：更适合专门的桌宠产品；TopShelf 的「多多」只是额外陪伴。

## TopShelf 的边界

- 只支持 Windows 10 / Windows 11 64 位。
- 只保存路径引用，不移动、不复制、不改名原文件。
- 不提供云同步、账号体系、自动归档或全盘文件管理。
- 局域网互传默认开启、仅限私有 IPv4 局域网、无需验证码；发送前无需配对，接收端可确认整批、排除单个文件或清空，也可一次发送给多台设备；可在窗口顶栏一键关闭。
- Windows 构建目前未做 Authenticode 代码签名；下载后请先核对 `SHA256SUMS.txt`。

---

## English

> This comparison is based on publicly described product positioning. Features, pricing, platforms and licenses change; check each vendor's current website before deciding.

**TopShelf is a persistent file shelf for Windows 10/11: press `F3`, keep the shelf open while switching windows, store path references only, and use it without an account or work-file uploads.**

| Category | Examples | Usually good at | Where TopShelf fits |
| :--- | :--- | :--- | :--- |
| Drag-and-drop shelves | Dropover, Yoink, Dropshelf | Holding files temporarily while moving between windows or apps | TopShelf opens on demand with `F3`, stays visible on focus loss, and combines frequent files, search and five common actions in one Windows panel |
| Desktop organizers | Stardock Fences, Coodesker, Tencent Desktop Organizer | Long-term icon grouping, desktop zones and visual organization | TopShelf offers multiple named, coloured regions with independent ordering, but manages only references dropped onto its shelf and does not take over the desktop |
| All-in-one panels | Unclutter, Dropzone | Combining shelves, clipboard, notes and quick actions | TopShelf does not become a clipboard manager, notes app or plugin marketplace |
| LAN sharing | LocalSend | Cross-platform, peer-to-peer LAN file sharing | TopShelf LAN transfer is a secondary feature for Windows PCs on the same private LAN; it requires no verification code, always asks the receiver to confirm, and never routes through a developer server |
| Search and launchers | Everything, Listary, PowerToys Run, Raycast | Full-disk indexing, app launching, command palettes and extensions | TopShelf searches its local shelf index; it is not a full-disk search or general launcher replacement |
| Desktop pets | VPet and similar | Character companionship, interactions and community content | Duoduo is optional and stays secondary to the file shelf |

**Choose TopShelf if** you want an on-demand `F3` shelf with up to 12 custom regions that stays open while you work on Windows. **Choose a desktop organizer** for full-desktop grouping, **a search tool** for whole-PC lookup, **a launcher** for keyboard app launching and extensions, **LocalSend-style tools** for cross-platform sharing, or **a dedicated pet app** for deeper character content.

**Boundaries:** Windows 10/11 x64 only; path references only (source files are not moved or copied); no cloud sync or account system; LAN transfer is on by default, private-LAN-only, requires no verification code, asks the receiver to confirm, lets the receiver exclude individual files or clear the batch, supports sending to multiple devices, and can be switched off in the top bar; Windows builds are currently not Authenticode-signed, so verify `SHA256SUMS.txt`.
