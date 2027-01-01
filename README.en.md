# SilkyMouse · Smoother mouse movement on Mac

[简体中文](README.md) · [Interactive comparison](https://celebridge.github.io/SilkyMouse/en/#demo) · [Test notes](TESTS.md#english) · [Feedback](https://github.com/Celebridge/SilkyMouse/issues/new/choose)

SilkyMouse is a macOS menu bar app for **smoother cursor motion with an everyday office mouse**, especially on a high-refresh-rate display. If the screen refreshes between mouse reports, it can show the same pointer position twice. SilkyMouse draws intermediate positions during free movement. Your mouse polling rate, DPI, system acceleration and normal scroll wheel settings stay unchanged.

**[Download SilkyMouse 0.8.3 preview for Apple silicon](https://github.com/Celebridge/SilkyMouse/releases/download/v0.8.3/SilkyMouse-0.8.3-arm64.dmg)** · [Release notes and SHA-256](https://github.com/Celebridge/SilkyMouse/releases/tag/v0.8.3)

macOS 14+ build target · Simplified Chinese UI · Free to use · Proprietary

> This preview is ad hoc signed. It has no Developer ID signature or Apple notarization. macOS may block it. Check the source and file integrity, and read [Apple’s guidance](https://support.apple.com/en-us/102445) before opening unfamiliar software.

[![A synthetic horizontal sweep at one-eighth speed, comparing the latest available mouse position with Adaptive 16 ms on the same timeline.](docs/assets/compare-en.gif)](https://celebridge.github.io/SilkyMouse/en/#demo)

The dots show positions from 0.6 seconds of simulated movement, sampled at 160 Hz with 125 Hz input on average. The blue pointer trails slightly. [Try three buffer settings and step through the frames.](https://celebridge.github.io/SilkyMouse/en/#demo)

## Try it in a minute

1. Open the DMG, drag **SilkyMouse.app** to Applications and launch it there. GitHub’s automatic source archives contain the public website and documentation only.
2. Start with **Adaptive 16 ms** (自适应平滑). Sweep across the same window. Hold **⌥ Option** to see the system pointer, release it and keep moving. Try a slow approach, a sudden acceleration and a stop.
3. Select **8 ms** for quicker response or **24 ms** for more buffering. The six choices are 6, 8, 10, 12, 16 and 24 ms. The second tab (更多) has Classic smoothing, a local replay and diagnostics.
4. Under 对照系统指针, choose Option, Control, Shift, Command, Control + Option, Shift + Option or Off (关闭). The modifier keys retain their usual behavior.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/main-dark.png">
  <img src="docs/assets/main-light.png" width="540" alt="SilkyMouse settings in Simplified Chinese with smoothing enabled, Adaptive 16 ms and Option selected">
</picture>

**Clicks use the system position.** The drawn pointer can briefly lag. Let it settle or hold the comparison key before aiming for a small target. Clicking, dragging and selection still use system coordinates. Closing settings leaves the app in the menu bar. Use 全部暂停 to pause or 退出 SilkyMouse to quit.

**New in 0.8.3**　The pointer stays above more floating windows. A centered macOS permission prompt may still cover it or cause flicker. Wait for the system pointer to return or pause from the menu bar before clicking. [See the test results](TESTS.md#english)

## Pan with a middle or side button

Open **更多 → 按键抓取 → 识别按键** (More → Button panning → Detect button), keep the pointer inside the settings window and press and release your preferred mouse button. You can also select buttons 3–32 manually. The primary and secondary buttons keep their usual behavior.

- Global panning is off by default, with button 7 preselected. Allow Accessibility to use it. Hold the selected button and move the mouse to pan in either or both directions. A tap on the assigned button does nothing while panning is enabled.
- The same number applies across mice. A vendor shortcut or gesture mapping may prevent a physical button from reaching macOS as a mouse button. Use a different button if needed.
- Version 0.8.2 fixed a delivery problem seen with a wheel utility running. If the app asks you to check permissions after an update, authorize the current SilkyMouse.app in System Settings. [On-device results](TESTS.md#english)

## Findings

One user found Adaptive 16 ms comfortable for office work on an M4 Mac with a 160 Hz display at 2× scale and a Logitech MX Master 4 receiver. They had no clear preference between two revisions in a short randomized comparison. App load, mouse timing and system compositing can still affect motion.

The table counts **consecutive samples at the same position** on a 2× pixel grid using identical synthetic input at 160 Hz. Repeated positions do not establish how many frames reached the display.

| Synthetic movement | Latest report | Adaptive 16 ms |
| --- | ---: | ---: |
| Horizontal sweep | 82 / 320 | 0 / 320 |
| Slow diagonal | 170 / 384 | 12 / 384 |
| Reversal, turn and stop | 119 / 264 | 7 / 264 |

Median lag relative to the ideal sweep increased from **4.0 to 16.2 ms**. The buffer is a target, and total input-to-display latency includes other delays. [Test conditions, caveats and replication steps](TESTS.md#english)

## Compatibility and terms

The download is arm64 only. Games, remote desktops, custom pointers, multiple displays and other macOS versions may behave differently. The smoothing feature does not require Accessibility or Screen Recording. Optional button panning requires Accessibility. Leave it off if another utility handles that button.

The app works offline, with no telemetry, typing logs or saved mouse paths. [Privacy, limitations and removal](PRIVACY.md#english)

Free for personal use and internal work. Modification, resale, bundling or redistribution requires prior written permission. [License](LICENSE.txt) · [Request permission](https://github.com/Celebridge/SilkyMouse/issues/new/choose)
