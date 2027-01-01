# SilkyMouse 轻迹 · 让 Mac 上的办公鼠标移动更顺滑

[English](README.en.md)　·　[在线看逐帧对照](https://celebridge.github.io/SilkyMouse/#demo)　·　[测试方法和结果](TESTS.md)　·　[反馈问题](https://github.com/Celebridge/SilkyMouse/issues/new/choose)

**在高刷屏上横移鼠标，箭头有时走一格、停一格？** 轻迹是一款 macOS 菜单栏工具，在两次鼠标上报之间补出指针位置，让慢移、加速和转向更连贯。鼠标 DPI、硬件回报率、系统加速度和普通滚轮的设置都保持不变。

**[下载 SilkyMouse 0.8.3 预览版 · DMG](https://github.com/Celebridge/SilkyMouse/releases/download/v0.8.3/SilkyMouse-0.8.3-arm64.dmg)**　[发布说明与 SHA-256](https://github.com/Celebridge/SilkyMouse/releases/tag/v0.8.3)

Apple 芯片 · 最低构建目标 macOS 14 · 简体中文界面 · 免费使用 · 闭源

> 本版仅有临时签名，无 Developer ID 签名，未经 Apple 公证。macOS 可能阻止首次打开。请核对来源和文件，遇到安全提醒时参考 [Apple 官方说明](https://support.apple.com/zh-cn/102445)。

[![同一次匀速横移的八分之一速模拟。上方是每帧可用的最新上报，下方是轻迹自适应 16 毫秒。两者同时播放，保留实际计算出的时间差。](docs/assets/compare.gif)](https://celebridge.github.io/SilkyMouse/#demo)

同一段 0.6 秒的合成输入，平均 125 Hz，显示模拟 160 Hz。图中的点标出每次刷新时的位置，间距越接近，移动越匀。蓝色箭头稍靠后，能看到平滑的代价。[切换 8、16、24 ms，暂停逐帧查看 →](https://celebridge.github.io/SilkyMouse/#demo)

## 用一分钟试出差别

1. 把 DMG 里的 **SilkyMouse.app** 拖进「应用程序」，从那里打开。GitHub 自动生成的 Source code 压缩包只含本仓库的页面和文档。
2. 默认是 **自适应平滑 · 16 ms**。在同一窗口匀速横移，按住 **⌥ Option** 查看系统指针，松开后继续移动。再试试慢移、突然加速、急停。
3. 想快一点，选 **8 ms**。想更平稳，试 **24 ms**。共 6、8、10、12、16、24 ms 六档。「更多」可切换经典平滑、慢放对照和诊断。
4. 如果 Option 已有用途，可在「对照系统指针」选择 Control、Shift、Command、Control + Option、Shift + Option，或关闭。按键原本的系统功能仍会生效。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/main-dark.png">
  <img src="docs/assets/main-light.png" alt="轻迹的指针页，平滑已开启，推荐自适应 16 毫秒，可自选按住对照的修饰键" width="540">
</picture>

**点击以系统位置为准。** 平滑箭头可能暂时落后。精细操作请先停稳，或按住对照键再移动。点击、拖拽和选字仍使用系统坐标。关掉设置窗口后轻迹留在菜单栏，点指针图标可暂停或退出。

**0.8.3 更新**　提高了平滑指针的显示层级，减少指针被置顶浮窗盖住的情况。部分居中的系统授权框仍可能遮挡箭头或引起闪动。看不清时先停稳，等系统指针恢复后再点，或在菜单栏选择「全部暂停」。[查看三种弹窗的测试结果](TESTS.md#window-level)

## 用中键或侧键拖动页面

**在「更多 → 按键抓取」点「识别按键」，把指针留在设置窗口里，按下并松开想用的鼠标键。** 也可以直接选择 3–32 号键。左键和右键保留原用途。

- 全局抓取默认关闭。选好键后允许辅助功能，按住该键移动鼠标即可横向、纵向或斜向平移。开启后这个键的单击不再执行原功能。进入「试手感 → 平移试手感」可在网格里试。
- 默认预选 7 号键，设置对所有鼠标的相同键号生效。如果厂商软件把侧键改成了快捷键或手势，轻迹可能收不到它。可改用其他中键或侧键。
- 0.8.2 起修复了同时运行滚轮工具时，按住抓取键却无法拖动页面的问题。若升级后提示「检查权限」，请在系统设置里重新允许当前的 SilkyMouse.app。[看实机对照](TESTS.md#panning)

## 测试看到什么

在一台 M4 Mac、160 Hz 显示器、2 倍缩放和罗技 MX Master 4 接收器的组合上，使用者认为自适应 16 ms 适合日常办公。两版起步与变速盲测的手感接近。偶发卡顿仍可能受应用负载、鼠标输入和系统合成影响。

下表用**合成输入**比较同一 2 倍像素网格上相邻两次刷新位置没变的次数。位置重复少，表示移动更连续。这里没有测量屏幕实际丢帧率。

| 160 Hz 模拟 | 系统参考 | 轻迹 16 ms |
| --- | ---: | ---: |
| 匀速横移 | 82 / 320 | 0 / 320 |
| 慢速斜移 | 170 / 384 | 12 / 384 |
| 反转、转向与急停 | 119 / 264 | 7 / 264 |

在第一组模拟中，相对理想轨迹的中位滞后从 **4.0 ms** 增至 **16.2 ms**。16 ms 是缓冲目标。输入到屏幕的总延迟还受硬件和系统影响。[查看实机读数、模拟条件、局限和复测步骤](TESTS.md)

## 适用范围和隐私

- 适合办公鼠标搭配高刷新率显示器。游戏、远程桌面、多屏接缝或自定义光标可能表现不同。当前仅提供 arm64 版本。最低构建目标是 macOS 14，尚未逐一验证所有机型和系统。
- 指针平滑不要求开启辅助功能或屏幕录制。可选的「按键抓取」需要辅助功能。若两个工具同时使用同一按键，请只保留一个工具处理它。
- 应用在本机运行，不联网、不上传轨迹、不记录键入文字。内置回放只含合成数据。[隐私、兼容性和卸载](PRIVACY.md)
- 本版允许个人和组织内部办公免费使用。修改、转售、捆绑或再分发须事先取得书面授权。[完整许可](LICENSE.txt) · [申请授权](https://github.com/Celebridge/SilkyMouse/issues/new/choose)

SilkyMouse is a macOS mouse pointer smoothing utility for everyday office mice on high-refresh displays. [Read in English →](README.en.md)
