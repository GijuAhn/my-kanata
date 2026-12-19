# my-kanata

Superwork is an editing and navigation layout for the Keychron K5 Pro. Tap Space to type a space or hold it for SpaceFn. Mouse controls are available only on the full-size numeric keypad.

The Silakka54 split version runs on Vial with SpaceFn and A/S/D/F holds for mouse, symbols, digits and function keys. Digit and Function share positions 1–9 on the right hand. Sign maps the first eight of those positions to `! @ # $ % ^ & *`. Both keyboards use **SpaceFn+N/M for tab switching**. [Silakka54 layout and evaluation](docs/silakka54-superwork.md)

## Run on Windows

The [Kanata 1.13.0 archive](releases/v1.13.0/README.md) includes the source, licenses and binaries for Windows, Linux and macOS. The Windows x64 WinIOv2 builds in [src/v1.13.0](src/v1.13.0/) share [kanata.kbd](src/kanata.kbd) with the previous release.

Run the following from the repository root to validate the configuration. Remove `--check --no-wait` to start the remapper.

```powershell
.\src\v1.13.0\kanata_windows_tty_winIOv2_x64.exe --check --no-wait --cfg .\src\kanata.kbd
```

The original `src` paths still contain Kanata 1.12.0. On Windows systems where App Control blocks 1.13.0, use the following command if the 1.12.0 TTY build is allowed.

```powershell
.\src\kanata_windows_tty_winIOv2_x64.exe --cfg .\src\kanata.kbd
```

In the keyboard profile used with Kanata, send the ordinary physical key codes, including `Space`, `Caps Lock`, `Insert` and `Num Lock`. Set the three keys above `Insert`, `Home`, and `Page Up` to `Print Screen`, `Scroll Lock`, and `Pause`. Set the Fn position between Right Win and Right Ctrl to `Menu` (Application) and the four keys above the number pad to `F13` through `F16` from left to right. [K5 Pro factory keymap](https://github.com/Keychron/qmk_firmware/blob/wireless_playground/keyboards/keychron/k5_pro/ansi/rgb/keymaps/via/keymap.c)

The configuration and diagrams use the K5 Pro 108-key ANSI layout.

The layout evaluation uses the 61 white keys in the ANSI reference diagram for 60%. This includes the top-left backtick, both Ctrl keys, and the bottom-row `Meta` position, which corresponds to Menu in this keymap. Base and SpaceFn together cover all 87 standard non-numpad keycodes on this 60% layout. [ANSI reference diagram](assets/ANSI_104_Keyboard_Layout_Diagram_with_Form_Factor.svg) · [Layout evaluation](docs/layout-audit-v1.12.0.md)

## Run on the keyboard with Keychron Launcher

For **K5 Pro ANSI RGB `3434:0250`**, choose this profile to keep the attached Mac layout and the Win media row. Set the switch to **Win**, connect by USB and stop Kanata. **Back up both the keymap and the macros privately.** The keymap replaces all four layers. Saving the macro file replaces all 16 slots and clears M1–M15.

Keep personal exports outside the repository. Git ignores local `assets/Keymap-K5 Pro*/` backup folders. On a fresh clone, run `python tools/guard.py install` once to enable the [pre-commit and pre-push checks](tools/guard.py).

1. In [Launcher](https://launcher.keychron.com/), import the [keymap](src/keychron-launcher/k5-pro-superwork-keymap.json) under **Keymap**. Wait for completion.
2. Under **Macro**, select **M0**, import [line selection](src/keychron-launcher/k5-pro-line-selection.json) and **save**. Reconnect and export both files again to [verify the stored settings](docs/k5-pro-launcher.md#재연결-후-검사).

Win uses Base 2. Holding Space or physical Fn opens layer 3. Fn+F3/F4 send My Computer and Calculator. Fn+F10/F11/F12 mute, lower and raise volume. **Insert and Fn+G always run M0.** Release modifiers first. Use Fn+C/V for copy/paste and Fn+Y for native Insert.

[Launcher guide and 10 changes (Korean)](docs/k5-pro-launcher.md) · [Base 2](assets/k5-pro-launcher-base.svg) · [SpaceFn 3](assets/k5-pro-launcher-spacefn.svg) · [Offline checks](test/keychron-launcher.mjs)

## Run on the keyboard with VIA

Choose one **VIA Save + Load** file for K5 Pro ANSI RGB `3434:0250`. Save your current layout first. Loading either file replaces all four layers and 16 macro slots. Both use the Mac switch position for Superwork with Windows/Linux keycodes.

| VIA file | Mac switch | Win / Linux switch |
| --- | --- | --- |
| [Dual mode](src/keychron-k5-pro-ansi-rgb.layout.json) | Standalone Base 0, SpaceFn 1 | **Use with Kanata.** Layer 2 sends the original 108 host codes, including F13–F16. With Kanata stopped this is ordinary keyboard input. |
| [Win standalone](src/keychron-k5-pro-ansi-rgb-win.layout.json) | Standalone Base 0, SpaceFn 3 | **Standalone Base 2, SpaceFn 3.** Both switch positions run Superwork on the keyboard. |

**For standard VIA on a Windows/Linux computer that cannot run Kanata, use Win standalone and set the switch to Win.** Load the file on a computer where VIA is allowed. The keyboard stores the layout and macros. VIA can be closed after setup. Check the layout after reconnecting the keyboard. In dual mode the Win position sends ordinary host codes and needs Kanata for Superwork.

Stop Kanata when using any standalone position. **SpaceFn is the only function layer.** Slot 3 in dual mode and slot 1 in Win standalone are unused. On Base, physical Caps Lock and Left Ctrl both send [Left Ctrl](https://docs.qmk.fm/keycodes_basic) (`KC_LCTL`) directly. While SpaceFn is active, physical Caps Lock still sends Ctrl, Left Ctrl toggles Caps Lock and Right Ctrl toggles Scroll Lock. Space uses `LT(1,KC_SPC)` or `LT(3,KC_SPC)`, the Shift keys use Space Cadet, and Right Alt/Ctrl use Mod-Tap.

**In standalone VIA, physical Insert always runs the line selection macro M0** (`Home` then `Shift+End`). Release modifiers before using Insert or `SpaceFn+G`. Holding Ctrl, including the Caps Lock position, can select the entire document. Physical Shift+Insert can change the selection and a quick release can also type `9` or `)` on US ANSI.

| Action | Standalone VIA input | Sent to the computer |
| --- | --- | --- |
| Copy | **SpaceFn+C** or △ above the keypad (Base F14) | `Ctrl+Insert` |
| Paste | **SpaceFn+V** or □ above the keypad (Base F15) | `Shift+Insert` |
| Native Insert | **SpaceFn+Y** | `Insert` with any held modifiers |

An offline replay of the previous layout on K5 Pro ANSI RGB v1.02 reached SpaceFn at 200 ms in the tested sequence. After typing a space, a quick second hold could repeat Space. Allow the layer to activate before using N/M or Caps Lock + T. [Standalone input examples and limits (Korean)](docs/k5-pro-shortcuts-2026-12-13.md#독립-via-사용-시-주의점)

The standard VIA profiles use physical Print Screen and Scroll Lock for those respective keys on standalone Base. While holding SpaceFn, press the physical **Print Screen / Scroll Lock / Pause** keys for volume down / up / mute. The three Kanata Base chords use `defchordsv2`. [QMK combos](https://docs.qmk.fm/features/combo)

The standard VIA profiles provide editing, navigation, lock-key and keypad mouse actions. Tap and hold decisions, quick tap behavior, pointer acceleration, and wheel repeat follow the K5 firmware. The layout evaluation describes how these differ from Kanata and excludes the three volume chords from the VIA parity check. [QMK tap-hold settings](https://docs.qmk.fm/tap_hold) · [Mouse keys](https://docs.qmk.fm/features/mouse_keys) · [VIA comparison](docs/layout-audit-v1.12.0.md#k5용-via-파일)

On SpaceFn in the standalone profile, the four keys above the numpad select Bluetooth hosts 1–3 and show battery level. Physical F1 toggles lighting, F2/F3 select the effect, F4–F11 adjust brightness, hue, saturation and speed in pairs, and F12 toggles NKRO. Use the number row for F1–F12 while SpaceFn is held. [K5 firmware keymap](https://github.com/Keychron/qmk_firmware/blob/666862cb8123b64a6b96718d739c6203ad99031f/keyboards/keychron/k5_pro/ansi/rgb/keymaps/via/keymap.c) · [QMK layers](https://docs.qmk.fm/feature_layers)

## Base layer

![Superwork Base on the 108-key K5 Pro. The number row shows Shift symbols above the unshifted characters. Purple highlights remapped or added keys. Dual-role keys show tap and hold.](assets/superwork-base.svg)

The Base and SpaceFn diagrams show **Kanata**. See the [Kanata and standalone VIA comparison](docs/k5-pro-shortcuts-2026-12-13.md#kanata와-독립-via-요약) for Insert, timing and top-row differences. Purple marks positions that differ from a standard ANSI keyboard. Timed tap/hold keys use separate lines, abbreviated to **T** and **H** on Right Alt and Right Ctrl.

| Physical key | Tap or single press | Hold |
| --- | --- | --- |
| `Space` | Space | SpaceFn |
| `Left Shift` / `Right Shift` | `(` / `)` | Left Shift / Right Shift |
| `Right Alt` | Right Alt (한/영 on Korean Type 1) | Left Shift |
| `Right Ctrl` | Right Ctrl (한자 on Korean Type 1) | Left Ctrl |

In Kanata, all five dual-role keys use `tap-repress-timeout` of **0 ms** and `hold-timeout` of **150 ms**. A quick re-press starts a fresh tap or hold decision. After tapping Space, press it again and hold for 150 ms to enter SpaceFn. For repeating spaces, hold `S` while SpaceFn is active. Either Shift also resolves as a hold when you press another key while holding it. [Kanata tap-hold](https://jtroo.github.io/config-1.13.0.html#tap-hold)

The Korean IME functions depend on the Windows keyboard layout. The two tap actions send the original right-side modifier keys.

| Physical key | Base action |
| --- | --- |
| `Caps Lock` | Left Ctrl |
| Physical `Left Ctrl` | Immediate Left Ctrl, including Ctrl+K, Ctrl+O, Ctrl+click and Ctrl+wheel. |
| `Insert` | **Alone, Select Line.** Press and release `Home`, then press `Shift+End`. In Kanata an active Ctrl, Shift, Alt or Win preserves the native Insert shortcut. The [fork](https://jtroo.github.io/config-1.13.0.html#fork) applies only to physical Insert. See the standalone limitation above. |
| `Num Lock` | `=` (hold Shift for `+`). Use `SpaceFn+Num Lock` to toggle Num Lock. |
| `Menu` | Menu (the Windows Application key) |
| `F13` | Select all (`Ctrl+A`) |
| `F14` | Copy (`Ctrl+Insert`) |
| `F15` | Paste (`Shift+Insert`) |
| `F16` | Backspace |

### Kanata volume chords

| Physical keys pressed together | Action |
| --- | --- |
| M and comma | Volume down |
| M and period | Volume up |
| Comma and period | Mute |

On Base, press the two keys within 20 ms. Kanata skips chord detection for 100 ms after ordinary input. Both keys must be released to end the chord. [Kanata input chords](https://jtroo.github.io/config-1.13.0.html#input-chords-v2)

## SpaceFn layer

![Superwork SpaceFn. N sends Ctrl+Shift+Tab and M sends Ctrl+Tab. Gray keypad keys control the mouse. A centered triangle inherits Base.](assets/superwork-spacefn.svg)

Hold Space while pressing the physical keys below. Releasing it ends SpaceFn. **▽** uses the action at the same position on Base. The top row in the Kanata map inherits Base except Esc, which opens Task Manager.

| Physical keys | SpaceFn action |
| --- | --- |
| `1` through `0`, `-`, `=` | `F1` through `F12`, in order |
| `Q` / `W` | `[` / `]` |
| `E` / `R` / `T` | Escape / Enter / Tab |
| Physical `Tab` | Menu (Application key) |
| `Y` | Insert |
| `A` / `S` | Left Alt / Space |
| `D` / `F` / `G` | Delete / Backspace / **M0, select the current line** |
| `Z` / `X` / `C` / `V` | Undo (`Ctrl+Z`) / cut (`Ctrl+X`) / copy (`Ctrl+Insert`) / paste (`Shift+Insert`) |
| `I` / `J` / `K` / `L` | ↑ / ← / ↓ / → |
| `U` / `O` and `H` / `;` | Page Up / Page Down and Home / End |
| `,` / `.` | Previous / next word (`Ctrl+Left` / `Ctrl+Right`) |
| `[` / `]` | Previous / next app (`Alt+Shift+Esc` / `Alt+Esc`) |
| `B` | Pause/Break (`break`). For Ctrl+Pause, hold physical `Caps Lock` as well. |
| `P` | Print Screen / SysRq (`prtsc`) |
| Physical backslash (`\`) | Backtick (`` ` ``). Add either Shift for tilde. |
| `/` | Backslash (`\`). Add either Shift for a pipe. |
| `N` | **Negative Move Tab** — `Ctrl+Shift+Tab` |
| `M` | **Move Tab** — `Ctrl+Tab` |
| Physical `Left Ctrl` / `Right Ctrl` | Caps Lock / Scroll Lock |
| Physical `Caps Lock` | Left Ctrl inherited from Base. Use it for Ctrl-modified shortcuts while SpaceFn is active. |
| `Esc` / `Delete` | Task Manager (`Ctrl+Shift+Esc`) / `@sasq` (`Ctrl+Alt+Delete`) |

In Kanata, SpaceFn inherits the apostrophe, double quote, physical backtick, Print Screen, Pause, arrow keys, End and Page Down from Base. Use `SpaceFn+T` for Tab while the layer is active.

### Switching tabs and selecting lines

Hold Space and tap N or M to send a complete shortcut. Some applications use recent history instead of tab order. In Kanata, hold physical Caps Lock with Space to keep Ctrl down while tapping N/M in a switcher. With the same hold, T sends Ctrl+Tab and U/O send Ctrl+Page Up/Down. On the K5, the original `=` and `-` keys on Base still give `+` and `_` with Shift.

On the [Silakka54](docs/silakka54-superwork.md#sign과-spacefn), hold the left inner thumb key for SpaceFn. N sends `Ctrl+Shift+Tab` and M sends `Ctrl+Tab`. Release Space and hold S for Sign. The outer keys of the five-column block form `()`, `[]`, `{}` and `<>` from top to bottom. Use F for `-`, V for `_`, the physical 8 key for `+` and O for `=`. To type `->`, keep S held and tap F, then slash. The Digit 8 position (I) still types `*` on Sign.

Release modifiers before using `SpaceFn+G`. The line macro inherits held modifiers and Ctrl can extend the selection to the entire document. The editor determines where Home lands on indented and wrapped lines.

### Numeric keypad

Hold SpaceFn to use the 11 mouse actions on the full-size numeric keypad. TKL and 60% layouts have no keyboard mouse bindings. In Kanata, holding a direction accelerates the pointer and holding a wheel key repeats one notch every 50 ms. In Kanata 1.13.0, holding keypad `4`, pressing `6` and releasing `6` resumes movement to the left. The same rule applies to vertical movement and scrolling. On the K5, one possible grip for a left-button drag is the right thumb on the left edge of keypad `0`, with the index finger on `4`, middle finger on `8`/`5`, and ring finger on `6`.

| Key | Action | Key | Action |
| --- | --- | --- | --- |
| `7` / `9` | Wheel up / down | `8` / `5` | Move pointer up / down |
| `4` / `6` | Move pointer left / right | `1` / `3` | Back / forward buttons (4 / 5) |
| `0` / `+` | Left / right buttons (1 / 2) | `2` | Middle button (3) |
| `Num Lock` | Toggle Num Lock | `/`, `*`, `-`, `.`, `Enter` | Inherit their Base keypad actions |

### Windows security screen

`SpaceFn+Delete` uses `@sasq` to emit the `Ctrl+Alt+Delete` key chord. To open the Windows security screen, use physical `Ctrl+Alt+Delete`. Windows handles that secure attention sequence separately. [Microsoft secure attention documentation](https://learn.microsoft.com/en-us/windows/win32/api/sas/nf-sas-sendsas)

## Files and references

| File | Purpose |
| --- | --- |
| [src/kanata.kbd](src/kanata.kbd) | Superwork runtime configuration |
| [K5 VIA dual mode](src/keychron-k5-pro-ansi-rgb.layout.json) / [Win standalone](src/keychron-k5-pro-ansi-rgb-win.layout.json) | Choose the switch behavior before importing |
| [K5 Launcher keymap](src/keychron-launcher/k5-pro-superwork-keymap.json) + [M0](src/keychron-launcher/k5-pro-line-selection.json) | [Win Superwork, preserved Mac layers and media row](docs/k5-pro-launcher.md) |
| [Silakka54 Vial layout](src/silakka54-superwork.vil) · [Diagram](assets/silakka54-superwork.svg) · [Checks](test/silakka54-layout.mjs) | Six active layers with SpaceFn tab switching and Sign symbols |
| [Regression checks](test/layout-regression.mjs) | Key events, VIA profiles and diagrams checked with the pinned Kanata 1.13.0 simulator. |
| [Layout evaluation and changes (Kanata 1.12.0, Korean)](docs/layout-audit-v1.12.0.md) | Form-factor coverage, score, and SpaceFn mappings |
| [K5 shortcut review (Korean)](docs/k5-pro-shortcuts-2026-12-13.md) | One-handed reach, modifier behavior and verification |
| [Superwork evaluation (Korean)](docs/superwork-layout-review-2026-12-11.md) | Editing tasks, typing examples and timing |
| [Layout references](assets/keyboard-layout-editor-permalink.md) | Current diagrams and earlier layout-editor links |
| [Core layout](assets/kanata_core.kbd) / [expanded layout](assets/kanata_expand.kbd) | Earlier compact layout and experimental layers |

Configuration syntax and platform key names are documented upstream. [Kanata 1.13.0 guide](https://jtroo.github.io/config-1.13.0.html) · [Kanata key names](https://github.com/jtroo/kanata/blob/v1.13.0/parser/src/keys/mod.rs)
