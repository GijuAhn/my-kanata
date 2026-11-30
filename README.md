# my-kanata

Superwork is a Windows editing and navigation layout for the Keychron K5 Pro. Tap `Space` to type a space. Hold it for about 150 ms to edit with the left hand, navigate with the right, or use the numeric keypad as a mouse.

## Run on Windows

Run this command from the repository root. The bundled WinIOv2 build is Kanata 1.12.0.

```powershell
.\src\kanata_windows_tty_winIOv2_x64.exe --cfg .\src\kanata.kbd
```

To check the configuration without starting the remapper, add `--check` to the command. In the keyboard profile used with Kanata, send the ordinary physical key codes, including `Space`, `Caps Lock`, `Insert` and `Num Lock`. Set the three keys above `Insert`, `Home`, and `Page Up` to `Print Screen`, `Scroll Lock`, and `Pause`. Set the Fn position between Right Win and Right Ctrl to `Menu` (Application) and the four keys above the number pad to `F13` through `F16` from left to right. [K5 Pro factory keymap](https://github.com/Keychron/qmk_firmware/blob/wireless_playground/keyboards/keychron/k5_pro/ansi/rgb/keymaps/via/keymap.c)

The configuration and diagrams use the K5 Pro 108-key ANSI layout with the four additional keys above the number pad.

## Base layer

![Superwork Base on the 108-key K5 Pro. Purple highlights remapped or added keys. Dual-role keys show tap and hold.](assets/superwork-base.svg)

Each keycap shows its action. Purple marks positions that differ from a standard ANSI keyboard. Dual-role keys show tap and hold on separate lines, abbreviated to **T** and **H** on the narrow Right Alt and Right Ctrl keys.

| Physical key | Tap or single press | Hold |
| --- | --- | --- |
| `Space` | Space | SpaceFn |
| `Left Shift` / `Right Shift` | `(` / `)` | Left Shift / Right Shift |
| `Right Alt` | Right Alt (한/영 on Korean Type 1) | Left Shift |
| `Right Ctrl` | Right Ctrl (한자 on Korean Type 1) | Left Ctrl |

The Korean IME functions depend on the Windows keyboard layout. The two tap actions send the original right-side modifier keys.

| Physical key | Base action |
| --- | --- |
| `Caps Lock` | Left Ctrl |
| `Insert` | **M0, select the current line.** Press and release `Home`, then press `Shift+End`. |
| `Num Lock` | `=` (hold Shift for `+`). Use `SpaceFn+Num Lock` to toggle Num Lock. |
| `Menu` | Menu (the Windows Application key) |

| Extra key | Input to Kanata | Base action |
| --- | --- | --- |
| ○ | `F13` | Select all (`Ctrl+A`) |
| △ | `F14` | Copy (`Ctrl+Insert`) |
| □ | `F15` | Paste (`Shift+Insert`) |
| × | `F16` | Backspace |

## SpaceFn layer

![Superwork SpaceFn. Green keys edit, blue keys navigate, and peach keypad keys control the mouse. A centered triangle marks an inherited Base action.](assets/superwork-spacefn.svg)

Hold `Space` while pressing the physical keys below. Releasing it returns to Base. **▽** uses the action at the same position on Base. Every key in the top row inherits Base except `Esc`, which opens Task Manager. Purple outlines identify the four extra K5 Pro keys.

| Physical keys | SpaceFn action |
| --- | --- |
| `1` through `0`, `-`, `=` | `F1` through `F12`, in order |
| `Q` / `W` | `[` / `]` |
| `E` / `R` / `T` | Escape / Enter / Tab |
| `Y` / `P` | Insert / Print Screen |
| `A` / `S` | Left Alt / Space |
| `D` / `F` / `G` | Delete / Backspace / **M0, select the current line** |
| `Z` / `X` / `C` / `V` | Undo (`Ctrl+Z`) / cut (`Ctrl+X`) / copy (`Ctrl+Insert`) / paste (`Shift+Insert`) |
| `I` / `J` / `K` / `L` | ↑ / ← / ↓ / → |
| `U` / `O` and `H` / `;` | Page Up / Page Down and Home / End |
| `,` / `.` | Previous / next word (`Ctrl+Left` / `Ctrl+Right`) |
| `[` / `]` | Previous / next app (`Alt+Shift+Esc` / `Alt+Esc`) |
| `B` / `N` / `M` / `/` | Pause / `=` / `-` / context menu |
| `Right Ctrl` | Caps Lock. Holding Left Shift as well produces Scroll Lock. |
| `Esc` / `Delete` | Task Manager (`Ctrl+Shift+Esc`) / `Ctrl+Alt+Delete` key chord |

### Numeric keypad

Hold SpaceFn for the mouse actions. Holding a direction accelerates the pointer. Holding a wheel key repeats one notch every 50 ms. The keypad `+` and `0` also work as held buttons for dragging.

| Key | Action | Key | Action |
| --- | --- | --- | --- |
| `7` / `9` | Wheel up / down | `8` / `5` | Move pointer up / down |
| `4` / `6` | Move pointer left / right | `1` / `3` | Back / forward buttons (4 / 5) |
| `0` / `+` | Left / right buttons (1 / 2) | `2` | Middle button (3) |
| `Num Lock` | Toggle Num Lock | `/`, `*`, `-`, `.`, `Enter` | Inherit their Base keypad actions |

### Windows security screen

`SpaceFn+Delete` emits the three configured keys. To open the Windows security screen, use physical `Ctrl+Alt+Delete`. Windows handles that secure attention sequence separately. [Microsoft secure attention documentation](https://learn.microsoft.com/en-us/windows/win32/api/sas/nf-sas-sendsas)

## Base volume combos

On Base, press both keys within 20 ms to adjust the volume. After an ordinary keypress, Kanata skips combo detection for 100 ms so a quick `m.` in an identifier such as `item.name` can be typed normally. Undo, cut, copy and paste are available individually on `SpaceFn+Z/X/C/V`.

| Keys | Action |
| --- | --- |
| `M + ,` / `M + .` / `, + .` | Volume down / volume up / mute |

## Files and references

| File | Purpose |
| --- | --- |
| [src/kanata.kbd](src/kanata.kbd) | Superwork runtime configuration |
| [Layout references](assets/keyboard-layout-editor-permalink.md) | Current diagrams and earlier layout-editor links |
| [Core layout](assets/kanata_core.kbd) / [expanded layout](assets/kanata_expand.kbd) | Earlier compact layout and experimental layers |

Configuration syntax and platform key names are documented upstream. [Kanata 1.12.0 guide](https://jtroo.github.io/config-1.12.0.html) · [Kanata key names](https://github.com/jtroo/kanata/blob/v1.12.0/parser/src/keys/mod.rs)
