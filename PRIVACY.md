# 轻迹的隐私、权限与兼容性

[回到首页](README.md) · [English](#english)

**SilkyMouse 0.8.3 在本机运行。** 它没有账号、联网更新、遥测或云端同步。无需提交数据就可以使用平滑功能。

- 自由移动时，应用短时处理鼠标坐标、时间、按钮和滚轮事件、修饰键状态、显示器信息及系统指针图案。对照键只判断指定修饰键是否按住，不注册全局文字输入监听，不记录键入内容，不录屏。
- 设置窗口会在本机读取鼠标产品名称和厂商、产品编号，以便识别部分鼠标和接收器。试手感和诊断在内存中运行。偏好设置及防止多开用的空锁文件保留在本机。应用不会把鼠标轨迹写入日志或发送到服务器。
- 普通平滑无需开启辅助功能。可选的全局「按键抓取」需要辅助功能权限。识别时，只在轻迹位于前台且鼠标位于设置窗口时接收候选按键。识别会在取消、切换窗口或 12 秒后结束。只保存所选鼠标键号，范围为 3–32。识别本身不会开启抓取。macOS 权限和事件可用性会因版本、设备或管理策略而异。
- 「慢放对照」在默认浏览器打开随应用附带的本地 HTML 文件。里面是预先生成的合成样本。浏览器可能按自身设置保留访问记录。访问项目网站、下载或反馈问题时，GitHub 按其[隐私声明](https://docs.github.com/zh/site-policy/privacy-policies/github-general-privacy-statement)处理访问。公开反馈请勿上传私人窗口、原始轨迹、设备序列号或含用户名的路径。

## 兼容性和恢复

应用在移动时临时隐藏系统指针，在不接收点击的透明窗口中绘制平滑指针。窗口层级提高后，部分系统授权框仍可能遮挡箭头。请停稳等系统指针恢复后再点。应用不会请求通知或日历权限。后台替换依赖 macOS 非公开接口，更新系统后可能失效。可见状态异常或没有安全接管条件时，应用会尝试恢复系统指针。若仍出现重影、异常位移或闪烁，请从菜单栏暂停或退出。避免同时开启两种替换指针的工具。

全屏游戏、远程桌面、录屏、特殊指针、不同刷新率的多显示器以及唤醒后切换窗口都可能与日常桌面不同。轻迹以日常办公为目标。快速点击或精确选择时，建议等指针停稳再点，或按住对照键移动。

**卸载**　从菜单栏退出，将「应用程序」中的 SilkyMouse.app 移到废纸篓。如曾开启辅助功能，在「系统设置 → 隐私与安全性 → 辅助功能」中移除该项。卸载应用后本机偏好可能保留。

## English

SilkyMouse 0.8.3 runs offline, with no account, updater, analytics or cloud sync. It briefly processes mouse movement, timestamps, buttons, scroll events, modifier state, display information and cursor artwork. The settings window can read product labels and vendor/product IDs locally. It does not record typed text, capture your screen, save movement paths or upload diagnostics. Preferences and an empty single-instance lock are stored locally.

Smoothing does not require Accessibility. Optional global button panning does. Detection starts in the foreground settings window and ends on cancellation, loss of focus or a 12-second timeout. Only the selected button number (3–32) is saved. Detection alone does not enable global panning. The replay opens a bundled HTML file containing synthetic examples in your browser, which may retain history. GitHub handles website visits, downloads and issue reports under its [privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement). Keep identifying details out of public issues.

SilkyMouse does not request access to notifications or calendars. A centered permission dialog can still obscure the pointer. Stop moving and wait for the system pointer before clicking. The visual overlay relies on a non-public macOS interface to hide the background system pointer. OS updates, multiple displays, remote desktops, recordings, games and custom cursors can change behavior. If you see duplicates, flicker or unexpected motion, pause or quit from the menu bar. Avoid running two pointer replacement tools together.

To uninstall, quit from the menu bar and move SilkyMouse.app from Applications to Trash. Remove any optional Accessibility grant in Privacy & Security. Preferences may remain on your Mac.
