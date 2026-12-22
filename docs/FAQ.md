# TopShelf 常见问题

> 本文同时提供中文与 English。当前版本：**v1.2.0**（Windows 10/11 x64）。

## 中文

### TopShelf 是开源软件吗？

不是。TopShelf 是免费使用（Freeware）的闭源软件，允许个人和商业使用，但不允许转售、商业再分发、修改版/重新打包、移除声明或冒充作者。v1.0.11 及更早版本曾按 MIT 许可发布，该历史许可不可撤回。

### 文件架为什么不会在点击网页后消失？

这是刻意设计。TopShelf 是常驻工具，不是弹窗。只有再次按 `F3`、点右上角关闭按钮，或从托盘选择收起，它才会隐藏。这样你可以一边看网页、输入或 `Alt+Tab`，一边继续使用文件架。

### 把文件拖进文件架会移动、复制或删除原文件吗？

不会。TopShelf 只保存路径引用，不移动、不复制、不改名原文件。从文件架中移除条目也只是移除引用。

### 动作栏只有 5 个文件动作吗？「复制文件」是什么意思？

是。焦点在文件上时按 `Tab`（或随时按 `Ctrl + K`）打开动作栏，文件动作为：打开、在资源管理器中定位、复制路径、压缩为 ZIP、复制文件。方向键可在 4 列网格中移动，`Ctrl + Space`、`Shift + 方向键` 和 `Ctrl + A` 可多选。

「复制文件」会把文件路径以 Windows 文件列表写入剪贴板，可以粘贴到聊天、邮件或资源管理器；它不是 Windows 原生分享面板。「复制路径」复制的是文本路径，两者不同。

### 批量操作有进度和失败重试吗？

有。批量打开、定位、复制路径、复制文件或压缩时，底部状态卡片会显示实时进度。部分项目失败后会保留失败原因和「重试失败项」按钮；重试只处理失败项，不会重复打开已成功的文件，也不会重复生成已经成功的 ZIP。所有操作都不会修改、移动或删除磁盘源文件；复制路径和复制文件只会替换剪贴板内容。

### 可以跨区域多选并整组移动吗？

可以。按住 `Ctrl` 点击其他可见区域中的条目，会把它加入当前选择，但不会切换当前活跃区域。拖住任一选中项放到另一个区域，所有来源区域中的选中引用会作为一次事务整组移动；放到某个来源区域时会合并到该区域，同一引用不会重复添加。文件架只修改区域成员关系，不移动、复制或删除磁盘上的原文件。按 `Ctrl + Z` 可一次恢复所有受影响区域。

### 局域网互传需要账号或云服务器吗？功能默认开启吗？

不需要账号，也不经过开发者服务器。Windows 电脑需在同一私有 IPv4 局域网内，发现对方设备后点选一台或多台设备、加入文件并发送，不需要验证码，文件点对点传输。

从 v1.1.3 起互传默认开启。可在互传窗口顶栏一键关闭；关闭后立即停止监听端口与广播，用户保存的关闭状态重启后仍保持。

### 收到文件时会自动写入吗？可以只收其中几个文件吗？

不会自动写入。v1.2.0 起，接收端必须人工确认；即使互传窗口没有打开，也会自动弹出确认窗口。窗口会显示发送设备、文件数量、文件清单/大小和接收文件夹；可以点击单个文件右侧的 `×` 排除该文件，或点击「清空」取消整批，只有点击「接收」后才开始写入。接收完成后「加入 TopShelf 文件架」默认开启，只添加引用，不会打开、执行或解压收到的文件，也可以关闭。

### 可以同时把同一批文件发给多台电脑吗？

可以。在附近设备列表中多选设备后加入同一批文件并点击「发送」，TopShelf 会分别发送到所有选中设备；最多并行处理 3 台，更多任务自动排队，并在各自设备卡片显示进度。

### 互传会覆盖同名文件或自动执行收到的文件吗？

不会覆盖。接收端会在同名文件后加 `(2)`、`(3)` 等后缀；传输通过 `.part` 临时文件、SHA-256 校验和原子改名完成。收到的文件不会自动打开、执行或解压，可在「最近传输」中查看最近 50 条记录。

### 局域网互传有队列和断点续传吗？

有。同一设备正在传输时，再发送的任务会排队等待；附近设备区顶部会显示当前任务、进度、续传偏移和排队数量。发送失败后，在「最近传输」中点击「重试」即可只续传未完成部分，不会重新发送已经完成的文件。设备卡片始终用于选择目标；队列摘要和传输记录中可以取消当前任务。

### `Ctrl + V` 粘贴的图片存到哪里？

保存在 `%APPDATA%\topshelf\clipboard-images`，并作为新项目加入文件架。原剪贴板图片不会被修改；重复粘贴会生成带 `(2)`、`(3)` 后缀的新文件。

### 搜索筛选条件可以可视化编辑吗？最近搜索保存在哪里？

可以。输入 `ext:pdf`、`in:项目`、`-草稿` 或 `-"旧版本"` 后，搜索框下方会出现对应标签；点击标签即可移除单个条件，「清除筛选」只移除筛选条件、保留普通关键词。最近 8 条搜索只保存在本机应用数据中，输入框为空时可点击复用或清除，不会上传。

### 第一格的 TopShelf 文件夹里为什么有 8 个文件？

它们来自 Windows 本机的使用频率记录（程序启动次数和最近文档），覆盖所有文件类型。新安装从零开始统计；第 9 名及以后不会进入该文件夹，但仍可在文件架与搜索中找到。

### 安装时提示「未知发布者」怎么办？

当前 Windows 构建未做 Authenticode 代码签名，首次运行可能触发 SmartScreen。请先从发布页核对 `SHA256SUMS.txt` 中的 SHA-256，再选择「更多信息 → 仍要运行」。

### 数据存在哪里？卸载会删除吗？

设置、文件架条目和图标缓存位于 `%APPDATA%\topshelf`。卸载程序默认不删除这些数据；需要彻底清理时，在退出 TopShelf 后手动删除该目录。

### 如何备份文件架，或换到另一台电脑？

打开设置 →「备份与恢复」→「导出备份」，会保存一个本机 JSON 文件，包含文件架路径、区域和设置，不包含文件内容或账号。另一台电脑安装 TopShelf 后点击「导入备份」即可恢复；导入会替换当前文件架、区域和设置，不会移动、覆盖或删除磁盘上的原文件。

### 误加文件、误压缩或误删区域可以撤销吗？

最近一次“加入文件架”“压缩”“删除区域”“调整区域顺序”或“跨区域移动”操作，可以在 10 分钟内按 `Ctrl + Z`，或从文件架菜单选择「撤销：…」。撤销只修改文件架引用和区域成员关系；如果相关区域之后又被改动，会拒绝覆盖新内容。压缩撤销只会在生成的 ZIP 仍与当时一致时移除该 ZIP，任何撤销都不会删除源文件。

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

Yes. With a file focused, press `Tab` (or press `Ctrl + K` anywhere) to open the action bar. The five file actions are: Open, Reveal in File Explorer, Copy path, Compress to ZIP and Copy file. Arrow keys move through the 4-column grid, while `Ctrl + Space`, `Shift + arrows` and `Ctrl + A` multi-select.

"Copy file" writes a Windows file-drop list to the clipboard so you can paste it into chat, email or File Explorer. It is not the Windows share sheet. "Copy path" copies the plain-text path instead.

### Do batch actions show progress and support retrying failures?

Yes. Batch open, reveal, copy path, copy file and compression show live progress in a compact status card at the bottom. If some items fail, the card keeps the first failure reason and offers **Retry failed items**. A retry processes only the failed items, so successful opens are not repeated and existing successful ZIP archives are not recreated. Source files on disk are never modified, moved or deleted; copy-path and copy-file only replace the clipboard contents.

### Can I multi-select across regions and move the whole set?

Yes. Hold `Ctrl` and click items in other visible regions to add them to the current selection without changing the active region. Drag any selected item onto another region to move all selected references from every source region in one transaction; drop it onto one of its source regions to merge them there without duplicating references. Only region membership changes—original files on disk are never moved, copied or deleted. Press `Ctrl + Z` to restore every affected region at once.

### Does LAN transfer need an account or a cloud server? Is it on by default?

No account and no developer server are involved. Windows PCs must be on the same private IPv4 LAN. Once the other device appears, select one or more devices, add files and send — no verification code is needed, and files transfer peer to peer.

LAN transfer is on by default since v1.1.3. Use the switch in the transfer window's top bar to turn it off; disabling it immediately stops listening and broadcasting, and a saved off state persists across restarts.

### Does receiving start automatically? Can I accept only some files?

No. Since v1.2.0, the receiving PC always asks for confirmation, even if the transfer window is closed. The dialog shows the sender, file count, file list and size, and destination folder. Click `×` beside an item to exclude it, or **Clear** to cancel the whole batch; files are written only after **Receive** is clicked. **Add to TopShelf after receiving** is on by default and adds references only — received files are not opened, executed or extracted — and can be turned off.

### Can I send the same batch to multiple PCs at once?

Yes. Select multiple devices in the nearby-devices list, add the same batch and click **Send**. TopShelf sends to every selected device, transfers up to three devices in parallel, queues the rest automatically, and shows progress on each device card.

### Can LAN transfer overwrite files or auto-run what I receive?

No. Name clashes get `(2)`, `(3)` and later suffixes. Transfers use a `.part` temporary file, SHA-256 verification and atomic rename. Received files are never opened, executed or extracted automatically, and the last 50 transfers are kept locally.

### Does LAN transfer support a queue and resume?

Yes. Sending another batch to a busy device queues it automatically. The top of the nearby-devices area shows the active transfer, progress, resume offset and queued count. If a send fails, choose **Retry** in Recent transfers to resume only the unfinished bytes instead of resending completed files. Device cards always select the target; the queue summary and transfer history provide cancel/retry actions.

### Where are images pasted with `Ctrl + V` stored?

They are saved to `%APPDATA%\topshelf\clipboard-images` and added to the shelf as a new item. The original clipboard image is left untouched. Repeated pastes get `(2)`, `(3)` suffixes.

### Can I edit search filters visually, and where are recent searches stored?

Yes. Entering `ext:pdf`, `in:project`, `-draft` or `-"old version"` shows removable chips below the search field. Clicking a chip removes that one condition; **Clear filters** leaves ordinary keywords intact. The last 8 searches are stored only in local app data, can be reused or cleared when the input is empty, and are never uploaded.

### Where do the 8 files in the TopShelf folder come from?

They come from local Windows usage records (program launch counts and recent documents) and cover all file types. Counting starts from zero on a fresh install. Anything ranked 9th or lower stays out of the folder but remains discoverable on the shelf and in search.

### What should I do if Windows shows "Unknown publisher"?

Current Windows builds are not Authenticode-signed, so SmartScreen may appear on first launch. Verify the SHA-256 against `SHA256SUMS.txt` from the release page first, then choose "More info → Run anyway".

### Where is my data stored? Will uninstalling remove it?

Settings, shelf items and the icon cache live in `%APPDATA%\topshelf`. The uninstaller does not delete this data by default; exit TopShelf and remove that folder manually for a full cleanup.

### How do I back up my shelf or move it to another PC?

Open Settings → Backup & restore → Export backup to save a local JSON file containing shelf paths, regions and settings (not file contents or an account). On the other PC, click Import backup to restore it. Import replaces the current shelf, regions and settings; it never moves, overwrites or deletes original files on disk.

### Can I undo adding a file, compressing files or deleting a region?

For the latest shelf-add, compress, region delete, region reorder or cross-region move, press `Ctrl + Z` within 10 minutes or choose "Undo: …" from the shelf menu. Undo only changes shelf references and region membership. If the affected regions changed afterwards, it refuses to overwrite newer work. A compression undo removes the generated ZIP only if it still matches the archive that was created, and no undo ever deletes source files.

### Which systems are supported?

Windows 10 or Windows 11, 64-bit, with 4 GB RAM or more recommended and about 400 MB of free disk space. Windows 7/8, 32-bit Windows and Linux are not supported. There is no macOS build for the current release.
