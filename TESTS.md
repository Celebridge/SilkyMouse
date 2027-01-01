# 轻迹的测试结果与边界

[回到首页](README.md) · [在线逐帧比较](https://celebridge.github.io/SilkyMouse/#demo) · [English](#english)

**结论**　同一串鼠标上报放到 160 Hz 的时间轴上，自适应 16 ms 让相邻位置重复得更少，代价是视觉上的跟随延迟。实机短测中，一位使用者认为日常办公可以接受。我们还没有其他机型上的系统性结论。

<a id="window-level"></a>

## 0.8.3 指针与浮窗

平滑指针的透明窗口改用 macOS 公开的最高窗口层级，仍然不接收点击、不抢焦点。只在创建窗口时设置层级。运动算法、缓冲、按键抓取和点击坐标没有改变。

在同一台 M4 Mac mini 上使用 macOS 27.3、160 Hz 和自适应 16 ms。先用两张测试窗口核对前后顺序，再由使用者实际移动鼠标。模拟浮窗的层级高于旧版指针窗口、低于新版。改动后两者的前后顺序反转。同为最高层时，新打开的窗口仍可能排在前面。

| 临时测试程序显示的界面 | 使用者观察 | 整段绘制计数 |
| --- | --- | ---: |
| 模拟置顶窗和按钮 | 箭头始终可见 | 2,220 |
| macOS 右上角通知授权横幅 | 箭头可见 | 1,091 |
| macOS 居中授权框 | 箭头仍可能被遮住或闪动 | 1,250 |

三次测试都没有报告绘制失败。计数覆盖每段测试期间的移动，不能直接说明最终屏幕是否显示了每一帧。系统请求由临时测试程序发起，发行版不会申请通知或日历权限。

**遇到遮挡时**，先停稳鼠标，等系统指针恢复后再点。必要时从菜单栏选择「全部暂停」，处理完弹窗后恢复。

<a id="panning"></a>

## 0.8.2 按键抓取

在 M4 Mac mini、MX Master 4 USB 接收器和 Mos 4.4.1 同时运行的环境中，旧版识别到了 7 号键和拖动，测试网格却没有收到滚动。我们在同一网格中连续做了四段各 3 秒的手动拖动，只在第 2、4 段把轻迹生成的滚动标为连续滚动序列。未更改其他鼠标工具的设置。

| 测试段 | 应用生成的滚动事件 | 网格收到的有效滚动 |
| --- | ---: | ---: |
| 1 · 原标记 | 189 | 0 |
| 2 · 新标记 | 199 | 197 |
| 3 · 原标记 | 159 | 0 |
| 4 · 新标记 | 149 | 149 |

**安装 0.8.2 后的独立复测**　不再使用临时标记调整。10 秒内系统层观测到 1,024 次来自轻迹的滚动，测试网格收到 1,020 次有效滚动，745 次同时包含横纵位移。使用者确认拖动恢复正常，识别按钮也正确识别了原来的 7 号键。输入和接收处的计数口径不同，系统可以合并相邻滚动。该结果不代表所有鼠标、应用或驱动的送达比例，也不能归因于某一款第三方软件。

按住后暂停再继续的行为另用模拟事件验证，未从实机复测中分离出足够长的按住静止段。30 个编号的路由和选择保存、切窗取消、按住时改键、主按键及普通滚轮透传均有自动化检查。真实设备仅核对了上述鼠标。

## 1. 实机观察

测试环境为配备 M4 的 Mac mini、macOS 27.3、160 Hz 显示器、2 倍缩放、罗技 MX Master 4 和 USB 接收器。下面是 0.8.0 阶段的记录。0.8.1 保留了这一版的平滑算法，调整了默认配置、设置窗口、原生对照键和公开分发方式。

| 在这台机器上观察到的现象 | 可以支持的结论 |
| --- | --- |
| 自适应 16 ms 下，随机顺序比较两段各 13 秒的起步、变速和折返 | 一位使用者认为 0.7.1 与 0.8.0 两段都顺，未分出明显高下。两段都开着平滑 |
| 一次日常使用的累计窗口有 16,111 对有效位置。系统参考重复 27.8%，绘制目标重复 5.1% | 这是同段输入的软件估算。参考坐标先取整到逻辑点，绘制坐标按屏幕像素计，精度有差异 |
| 测试后另一次读取累计统计，31 次起步均提交，最慢 1.97 ms，估计漏了 6 个刷新时刻，绘制失败 0 次 | 起步时间止于应用提交。两次累计窗口有可能重叠，不能相加或归给某一段盲测 |

系统参考来自已收到的鼠标位置，按目标缓冲对齐时间。只比较相邻、能匹配、间隔不超过 50 ms 的位置。这里没有用摄像机测显示器，也没有测从手部动作到像素点亮的总延迟。不同前台应用、后台压力和窗口切换仍可能造成卡顿。

## 2. 合成回放

0.8.1 至 0.8.3 随附同一组四条合成轨迹。上方轨道保持当时最新到达的鼠标位置，下方轨道为引擎的实际输出。两轨都在 160 Hz 采样，使用同一时刻、同一输入和同一 2 倍像素网格。所有模拟数据均在打包前计算。

| 动作 | 纳入统计的区间 | 有效帧对 | 系统参考重复 | 自适应 16 ms 重复 |
| --- | ---: | ---: | ---: | ---: |
| 横向匀速 850 点/秒 | 0.60–2.60 s | 320 | 82（25.6%） | 0（0%） |
| 斜向慢移约 99 点/秒 | 0.35–2.75 s | 384 | 170（44.3%） | 12（3.1%） |
| 反转、转向、急停 | 0.15–1.80 s | 264 | 119（45.1%） | 7（2.7%） |

**怎么数**　把每个坐标分量乘以 2 后四舍五入到像素，两帧的横、纵坐标都相同就算一次重复。重复位置在静止、极慢移动和转向时也很正常。该指标只反映位置连续性，无法判断屏幕是否漏帧、点击是否准确或轨迹是否偏移。

**延迟一并看**　匀速横移时，系统参考相对理想位置的中位滞后为 4.0 ms，轻迹为 16.2 ms。慢速斜移中，这两个数值为 5.5 和 17.5 ms。算法将沿运动方向的位置误差除以真值速度，只统计稳定速度区间。单次转向急停模拟中，两轨都未越过终点。停后持续进入终点 0.25 逻辑点以内的时间分别为 6.25 和 25.0 ms。

**复测**　打开「更多 → 慢放对照」，选择自适应平滑、16 ms、当前优化，按真实时间播放并查看 2 倍网格统计。快速横移按 4、12、8、5、11、6、10、7、9、8 ms 循环上报，平均 125 Hz。首页动图展示其中 0.60–1.20 s 的 96 个间隔，两个轨道分别重复 27 次和 0 次。网页的小节选和完整统计的分母不同，网页里的静止段也计入。播放速度受浏览器和显示器限制。

## 3. 突然变速能改善多少

0.7.1 与 0.8.0 的离线比较固定 125 Hz 输入、160 Hz 显示和 2 倍像素网格，轮换 8 组起始相位。速度由之前 3 个刷新间隔估计，连续两次落入目标速度 ±25% 范围即算跟上，至少容许一个像素误差。下表给出达到这个条件的中位时间。

| 动作 | 0.7.1 | 0.8.0 |
| --- | ---: | ---: |
| 150 → 850 点/秒 | 44.38 ms | 43.59 ms |
| 150 → 1,500 点/秒 | 46.72 ms | 44.38 ms |
| 停 32 ms 后以 850 点/秒重启 | 47.50 ms | 45.94 ms |
| 停 28 ms 后反向 | 51.41 ms | 50.63 ms |

覆盖 16 种动作、6 种节奏的 96 组比较中，只有 10 组指标发生变化。改善幅度小，符合两段实机手感很接近的反馈。这里的速度响应包含估算窗口，与缓冲档位和端到端延迟分开看。

## 4. 自己试一次

在同一应用里沿相同区域来回移动。保持设备连接方式、显示器、缩放和后台负载不变。按住对照键比较系统指针，松开后继续移动。先看匀速，再试小幅瞄准、突然提速和急停。若某个应用里经常卡顿，可在「更多 → 稳定性」重新测量，分别看输入送达、刷新间隔和绘制耗时。

「更多 → 30 秒对照」比较两个平滑引擎的起步和变速，需先选择自适应 16 ms。它会清零当前统计，结束或取消时恢复测试前的引擎选择。比较系统原生指针只需用对照键。

### English

[English home](README.en.md) · [Interactive comparison](https://celebridge.github.io/SilkyMouse/en/#demo)

**Cursor visibility in 0.8.3.** The click-through pointer panel now uses the highest public macOS window level. The movement algorithm and button panning are unchanged. In tests with Adaptive 16 ms on a 160 Hz M4 Mac mini running macOS 27.3, the pointer stayed visible over a simulated floating window and the notification permission banner. It could still disappear or flicker over a centered system permission dialog. Another window at the same level can also appear above it. The app reported zero drawing failures in all three sessions, which does not prove final visibility. Only temporary test utilities requested system prompts. SilkyMouse does not request notification or calendar access.

If the pointer is hard to see, stop moving and wait for the system pointer, or use 全部暂停 in the menu bar before interacting with a prompt.

**Button panning in 0.8.2.** With an MX Master 4 receiver and Mos 4.4.1 running, four alternating three-second passes in the same grid produced 0 of 189, 197 of 199, 0 of 159 and 149 of 149 effective scroll events. The only change in passes two and four was the continuous-scroll marker on SilkyMouse output. No other app settings changed. In a separate 10-second run of the installed build, the grid received 1,020 effective scroll events, 745 with both axes, while 1,024 were observed at the system layer. Different stages can coalesce events. The user confirmed restored panning and successful detection of button 7. Simulated tests cover buttons 3–32 and resuming after a pause. These results do not establish compatibility with every device or app.

**On-device observation.** A single user compared two randomized 13-second passes on an M4 Mac mini, macOS 27.3, 160 Hz, 2× scaling and an MX Master 4 with USB receiver. Both passes used Adaptive 16 ms. They reported no clear preference between 0.7.1 and 0.8.0. Version 0.8.1 keeps the 0.8.0 motion algorithm.

A 0.8.0 session reported 27.8% repeated reference positions and 5.1% repeated drawing targets across 16,111 matched pairs. This in-app estimate time-aligns input and drawing targets, rejects intervals over 50 ms and floors reference coordinates to whole logical points before comparing pixels. The tracks therefore have different precision. It cannot measure actual dropped frames or end-to-end latency. A separate, potentially overlapping counter snapshot showed 31 of 31 starts submitted, a maximum first submission time of 1.97 ms, six estimated missed refresh slots and no drawing failures.

**Synthetic playback.** Both tracks use the same 160 Hz clock and 2× pixel grid. Round both coordinates to this grid and count consecutive identical positions. The latest report and Adaptive 16 ms respectively gave 82 vs 0 repeats in 320 intervals of horizontal motion, 170 vs 12 in 384 intervals of slow diagonal movement and 119 vs 7 in 264 intervals of reversals and turns. Repeats in stationary periods are expected. Median lag relative to ideal motion rose from 4.0 to 16.2 ms in the sweep, and from 5.5 to 17.5 ms in the diagonal. In the single stop example neither track overshot the endpoint. Settling within 0.25 points took 6.25 vs 25 ms.

The sweep uses 850 points/s, cycling through 4, 12, 8, 5, 11, 6, 10, 7, 9 and 8 ms between reports. The full measurement covers 0.60–2.60 s. The GIF uses a shorter 0.60–1.20 s excerpt with 27 vs 0 repeats over 96 intervals. Open 更多 → 慢放对照 for the full synthetic examples.

**Limits.** In 96 offline transition comparisons, 10 groups showed a metric change. The median time to reach the speed criterion after a 150 to 1,500 points/s jump fell from 46.72 to 44.38 ms. The criterion includes a three-interval velocity estimate and two consecutive readings within 25% of target speed with one pixel of tolerance. Different frontmost apps, system load and display configurations may still cause stutter. More devices and longer tests are needed.
