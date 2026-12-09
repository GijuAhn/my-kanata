# my-kanata

Superwork is an editing and navigation layout for the Keychron K5 Pro. Tap Space to type a space or hold it for SpaceFn. Mouse controls are available only on the full-size numeric keypad.

## Run on Windows

Run this command from the repository root. The bundled WinIOv2 build is Kanata 1.12.0.

```powershell
.\src\kanata_windows_tty_winIOv2_x64.exe --cfg .\src\kanata.kbd
```

To check the configuration without starting the remapper, add `--check` to the command. In the keyboard profile used with Kanata, send the ordinary physical key codes, including `Space`, `Caps Lock`, `Insert` and `Num Lock`. Set the three keys above `Insert`, `Home`, and `Page Up` to `Print Screen`, `Scroll Lock`, and `Pause`. Set the Fn position between Right Win and Right Ctrl to `Menu` (Application) and the four keys above the number pad to `F13` through `F16` from left to right. [K5 Pro factory keymap](https://github.com/Keychron/qmk_firmware/blob/wireless_playground/keyboards/keychron/k5_pro/ansi/rgb/keymaps/via/keymap.c)

The configuration and diagrams use the K5 Pro 108-key ANSI layout.

The layout evaluation uses the 61 white keys in the ANSI reference diagram for 60%. This includes the top-left backtick, both Ctrl keys, and the bottom-row `Meta` position, which corresponds to Menu in this keymap. Base and SpaceFn together cover all 87 standard non-numpad keycodes on this 60% layout. [ANSI reference diagram](assets/ANSI_104_Keyboard_Layout_Diagram_with_Form_Factor.svg) · [Layout evaluation](docs/layout-audit-v1.12.0.md)

## Run on the keyboard with VIA

The [K5 Pro ANSI RGB layout](src/keychron-k5-pro-ansi-rgb.layout.json) is a **VIA Save + Load** file for device `3434:0250`. Save your existing layout first if you plan to load it. Import replaces all four layer maps and the 16 macro slots. It also repurposes the keyboard's Mac switch position. The file can be inspected offline.

| K5 switch | Keyboard mapping in this file | Host setup |
| --- | --- | --- |
| **Mac** | Superwork standalone. Layer 0 is Base, and Space holds layer 1 for editing and numeric keypad mouse controls. The keys send Windows/Linux codes in this position. | Run with Kanata stopped to avoid applying the layout twice. |
| **Win** | Layer 2 sends the original 108 host codes, including F13–F16. | Run Kanata for Superwork, or leave it stopped for ordinary keyboard input. |

On the standalone layout, Space uses `LT(1,KC_SPC)`, the Shift keys use Space Cadet, and Right Alt/Ctrl use Mod-Tap. SpaceFn maps physical Left Ctrl to Caps Lock (`KC_CAPS`) and Right Ctrl to Scroll Lock (`KC_SLCK`) through direct VIA keycodes. The fourth VIA slot is transparent to match the K5 firmware's four-layer format.

The standalone K5 profile uses physical Print Screen and Scroll Lock for those respective keys on Base. While holding SpaceFn, press the physical **Print Screen / Scroll Lock / Pause** keys for volume down / up / mute. The three Kanata Base chords use `defchordsv2`. [QMK combos](https://docs.qmk.fm/features/combo)

The stock K5 VIA profile provides editing, navigation, lock-key and keypad mouse actions. Its tap and hold decisions, quick tap behavior, pointer acceleration, and wheel repeat follow the K5 firmware. The layout evaluation describes how these differ from Kanata and excludes the three volume chords from the VIA parity check. [QMK tap-hold settings](https://docs.qmk.fm/tap_hold) · [Mouse keys](https://docs.qmk.fm/features/mouse_keys) · [VIA comparison](docs/layout-audit-v1.12.0.md#k5용-via-파일)

On SpaceFn in the standalone profile, the four keys above the numpad select Bluetooth hosts 1–3 and show battery level. Physical F1 toggles lighting, F2/F3 select the effect, F4–F11 adjust brightness, hue, saturation and speed in pairs, and F12 toggles NKRO. Use the number row for F1–F12 while SpaceFn is held. [K5 firmware keymap](https://github.com/Keychron/qmk_firmware/blob/666862cb8123b64a6b96718d739c6203ad99031f/keyboards/keychron/k5_pro/ansi/rgb/keymaps/via/keymap.c) · [QMK layers](https://docs.qmk.fm/feature_layers)

## Base layer

![Superwork Base on the 108-key K5 Pro. The number row shows Shift symbols above the unshifted characters. Purple highlights remapped or added keys. Dual-role keys show tap and hold.](assets/superwork-base.svg)

Each keycap shows its action. Purple marks positions that differ from a standard ANSI keyboard. Timed tap/hold keys use separate lines, abbreviated to **T** and **H** on Right Alt and Right Ctrl.

| Physical key | Tap or single press | Hold |
| --- | --- | --- |
| `Space` | Space | SpaceFn |
| `Left Shift` / `Right Shift` | `(` / `)` | Left Shift / Right Shift |
| `Right Alt` | Right Alt (한/영 on Korean Type 1) | Left Shift |
| `Right Ctrl` | Right Ctrl (한자 on Korean Type 1) | Left Ctrl |

In Kanata, all five dual-role keys use `tap-repress-timeout` of **0 ms** and `hold-timeout` of **150 ms**. A quick re-press starts a fresh tap or hold decision. After tapping Space, press it again and hold for 150 ms to enter SpaceFn. For repeating spaces, hold `S` while SpaceFn is active. Either Shift also resolves as a hold when you press another key while holding it. [Kanata tap-hold](https://jtroo.github.io/config-1.12.0.html#tap-hold)

The Korean IME functions depend on the Windows keyboard layout. The two tap actions send the original right-side modifier keys.

| Physical key | Base action |
| --- | --- |
| `Caps Lock` | Left Ctrl |
| Physical `Left Ctrl` | Immediate Left Ctrl, including Ctrl+K, Ctrl+O, Ctrl+click and Ctrl+wheel. |
| `Insert` | **M0, select the current line.** Press and release `Home`, then press `Shift+End`. |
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

On Base, press the two keys within 20 ms. Kanata skips chord detection for 100 ms after ordinary input. Both keys must be released to end the chord. [Kanata input chords](https://jtroo.github.io/config-1.12.0.html#input-chords-v2)

## SpaceFn layer

![Superwork SpaceFn. Left Ctrl sends Caps Lock, Right Ctrl sends Scroll Lock, and gray keypad keys control the mouse. A centered triangle marks an inherited Base action.](assets/superwork-spacefn.svg)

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
| `N` / `M` | `=` / `-` |
| Physical `Left Ctrl` / `Right Ctrl` | Caps Lock / Scroll Lock |
| Physical `Caps Lock` | Left Ctrl inherited from Base. Use it for Ctrl-modified shortcuts while SpaceFn is active. |
| `Esc` / `Delete` | Task Manager (`Ctrl+Shift+Esc`) / `@sasq` (`Ctrl+Alt+Delete`) |

SpaceFn inherits the apostrophe, double quote, physical backtick, Print Screen, Pause, arrow keys, End and Page Down from Base. Use `SpaceFn+T` for Tab while the layer is active.

### Numeric keypad

Hold SpaceFn to use the 11 mouse actions on the full-size numeric keypad. TKL and 60% layouts have no keyboard mouse bindings. In Kanata, holding a direction accelerates the pointer and holding a wheel key repeats one notch every 50 ms. On the K5, one possible grip for a left-button drag is the right thumb on the left edge of keypad `0`, with the index finger on `4`, middle finger on `8`/`5`, and ring finger on `6`.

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
| [K5 VIA layout](src/keychron-k5-pro-ansi-rgb.layout.json) | Standalone firmware keymap and raw host profile |
| [Regression material](test/layout-regression.mjs) | Artifact assertions and prior input cases for the pinned Kanata simulator. |
| [Layout evaluation and changes (Korean)](docs/layout-audit-v1.12.0.md) | Form-factor coverage, score, and SpaceFn mappings |
| [Layout references](assets/keyboard-layout-editor-permalink.md) | Current diagrams and earlier layout-editor links |
| [Core layout](assets/kanata_core.kbd) / [expanded layout](assets/kanata_expand.kbd) | Earlier compact layout and experimental layers |

Configuration syntax and platform key names are documented upstream. [Kanata 1.12.0 guide](https://jtroo.github.io/config-1.12.0.html) · [Kanata key names](https://github.com/jtroo/kanata/blob/v1.12.0/parser/src/keys/mod.rs)
