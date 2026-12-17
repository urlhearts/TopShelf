# TopShelf 常见问题

> 本文同时提供中文与 English。当前版本：**v1.1.3**（Windows 10/11 x64）。

## 中文

### TopShelf 是开源软件吗？

不是。TopShelf 是免费使用（Freeware）的闭源软件，允许个人和商业使用，但不允许转售、商业再分发、修改版/重新打包、移除声明或冒充作者。v1.0.11 及更早版本曾按 MIT 许可发布，该历史许可不可撤回。

### 文件架为什么不会在点击网页后消失？

这是刻意设计。TopShelf 是常驻工具，不是弹窗。只有再次按 `F3`、点右上角关闭按钮，或从托盘选择收起，它才会隐藏。这样你可以一边看网页、输入或 `Alt+Tab`，一边继续使用文件架。

### 把文件拖进文件架会移动、复制或删除原文件吗？

不会。TopShelf 只保存路径引用，不移动、不复制、不改名原文件。从文件架中移除条目也只是移除引用。

### 动作栏只有 5 个文件动作吗？「复制文件」是什么意思？

是。按 `Tab` 或 `Ctrl + K` 打开动作栏，文件动作为：打开、在资源管理器中定位、复制路径、压缩为 ZIP、复制文件。

「复制文件」会把文件路径以 Windows 文件列表写入剪贴板，可以粘贴到聊天、邮件或资源管理器；它不是 Windows 原生分享面板。「复制路径」复制的是文本路径，两者不同。

### 局域网互传需要账号或云服务器吗？功能默认开启吗？

不需要账号，也不经过开发者服务器。两台 Windows 电脑需在同一私有 IPv4 局域网内，发现对方设备后直接点选或拖入文件即可发送，不需要验证码，文件点对点传输。

从 v1.1.3 起互传默认开启。可在互传窗口顶栏一键关闭；关闭后立即停止监听端口与广播，用户保存的关闭状态重启后仍保持。

### 互传会覆盖同名文件或自动执行收到的文件吗？

不会覆盖。接收端会在同名文件后加 `(2)`、`(3)` 等后缀；传输通过 `.part` 临时文件、SHA-256 校验和原子改名完成。收到的文件不会自动打开、执行或解压，可在「最近传输」中查看最近 50 条记录。

### `Ctrl + V` 粘贴的图片存到哪里？

保存在 `%APPDATA%\topshelf\clipboard-images`，并作为新项目加入文件架。原剪贴板图片不会被修改；重复粘贴会生成带 `(2)`、`(3)` 后缀的新文件。

### 第一格的 TopShelf 文件夹里为什么有 8 个文件？

它们来自 Windows 本机的使用频率记录（程序启动次数和最近文档），覆盖所有文件类型。新安装从零开始统计；第 9 名及以后不会进入该文件夹，但仍可在文件架与搜索中找到。

### 安装时提示「未知发布者」怎么办？

当前 Windows 构建未做 Authenticode 代码签名，首次运行可能触发 SmartScreen。请先从发布页核对 `SHA256SUMS.txt` 中的 SHA-256，再选择「更多信息 → 仍要运行」。

### 数据存在哪里？卸载会删除吗？

设置、文件架条目和图标缓存位于 `%APPDATA%\topshelf`。卸载程序默认不删除这些数据；需要彻底清理时，在退出 TopShelf 后手动删除该目录。

### TopShelf 支持哪些系统？

仅支持 Windows 10 / Windows 11 64 位，建议 4 GB 以上内存、约 400 MB 可用磁盘空间。不支持 Windows 7 / 8、32 位 Windows 或 Linux。当前版本没有 macOS 构建。

---

## English

### Is TopShelf open source?

No. TopShelf is freeware: free for personal and commercial use, but closed source and not open for resale, commercial redistribution, modified/repackaged builds, removal of notices or misrepresentation of authorship. Versions v1.0.11 and earlier were previously released under the MIT License; that historical license cannot be revoked.

### Why does the shelf stay open after I click a web page?

That is intentional. TopShelf is a persistent tool, not a popup. It hides only when you press `F3` again, click the close button, or choose Collapse shelf from the tray. This lets you browse, type or `Alt+Tab` while the shelf remains available.

### Does dragging a file onto the shelf move, copy or delete it?

No. TopShelf stores a path reference only. It never moves, copies or renames the source file. Removing an entry from the shelf removes only the reference.

### Are there really only five file actions? What does "Copy file" do?

Yes. Press `Tab` or `Ctrl + K` to open the action bar. The five file actions are: Open, Reveal in File Explorer, Copy path, Compress to ZIP and Copy file.

"Copy file" writes a Windows file-drop list to the clipboard so you can paste it into chat, email or File Explorer. It is not the Windows share sheet. "Copy path" copies the plain-text path instead.

### Does LAN transfer need an account or a cloud server? Is it on by default?

No account and no developer server are involved. Both Windows PCs must be on the same private IPv4 LAN. Once the other device appears, click it or drag files onto it to send — no verification code is needed, and files transfer peer to peer.

LAN transfer is on by default since v1.1.3. Use the switch in the transfer window's top bar to turn it off; disabling it immediately stops listening and broadcasting, and a saved off state persists across restarts.

### Can LAN transfer overwrite files or auto-run what I receive?

No. Name clashes get `(2)`, `(3)` and later suffixes. Transfers use a `.part` temporary file, SHA-256 verification and atomic rename. Received files are never opened, executed or extracted automatically, and the last 50 transfers are kept locally.

### Where are images pasted with `Ctrl + V` stored?

They are saved to `%APPDATA%\topshelf\clipboard-images` and added to the shelf as a new item. The original clipboard image is left untouched. Repeated pastes get `(2)`, `(3)` suffixes.

### Where do the 8 files in the TopShelf folder come from?

They come from local Windows usage records (program launch counts and recent documents) and cover all file types. Counting starts from zero on a fresh install. Anything ranked 9th or lower stays out of the folder but remains discoverable on the shelf and in search.

### What should I do if Windows shows "Unknown publisher"?

Current Windows builds are not Authenticode-signed, so SmartScreen may appear on first launch. Verify the SHA-256 against `SHA256SUMS.txt` from the release page first, then choose "More info → Run anyway".

### Where is my data stored? Will uninstalling remove it?

Settings, shelf items and the icon cache live in `%APPDATA%\topshelf`. The uninstaller does not delete this data by default; exit TopShelf and remove that folder manually for a full cleanup.

### Which systems are supported?

Windows 10 or Windows 11, 64-bit, with 4 GB RAM or more recommended and about 400 MB of free disk space. Windows 7/8, 32-bit Windows and Linux are not supported. There is no macOS build for the current release.
