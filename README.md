# my-kanata

The Superwork layout brings the Keychron K5 Pro editing and navigation layers to a Windows keyboard. Tap `Space` to type a space. Hold it for about 150 ms to edit with the left hand, navigate with the right, or use the numeric keypad as a mouse.

## Run on Windows

Run this command from the repository root. The bundled WinIOv2 build is Kanata 1.12.0.

```powershell
.\src\kanata_windows_tty_winIOv2_x64.exe --cfg .\src\kanata.kbd
```

To check the configuration without starting the remapper, add `--check` to the command. The maps below assume ordinary Windows key codes. If the photographed layout is already stored on a K5 Pro, it can run on its own. To use Kanata, choose a keyboard profile that sends ordinary inputs such as `Space`, `Caps Lock` and `Insert` so Kanata can handle their Superwork actions.

The K5 Pro’s physical `Fn` (`MO(3)`) operates inside the keyboard. On a keyboard that sends `Menu` (Application), holding that key activates SpaceFn immediately. [K5 Pro factory keymap](https://github.com/Keychron/qmk_firmware/blob/wireless_playground/keyboards/keychron/k5_pro/ansi/rgb/keymaps/via/keymap.c)

## Base layer

![Superwork Base. Highlighted keycaps show tap-hold modifiers, line selection on Insert, equals on Num Lock and the four optional keys above the keypad.](assets/superwork-base.svg)

On highlighted keys the small legend identifies the **physical key**. For dual-role keys the **tap** action comes first and the **hold** action second.

| Physical key | Tap or single press | Hold |
| --- | --- | --- |
| `Space` | Space | SpaceFn |
| `Left Shift` / `Right Shift` | `(` / `)` | Left Shift / Right Shift |
| `Right Alt` | Right Alt (한/영 on Korean Type 1) | Left Shift |
| `Right Ctrl` | Right Ctrl (한자 on Korean Type 1) | Left Ctrl |
| `Menu` | — | SpaceFn from key-down |

The Korean IME functions depend on the Windows keyboard layout. The two tap actions send the original right-side modifier keys.

| Physical key | Base action |
| --- | --- |
| `Caps Lock` | Left Ctrl |
| `Insert` | **M0, select the current line.** Press and release `Home`, then press `Shift+End`. |
| `Num Lock` | `=` (hold Shift for `+`). Use `SpaceFn+Num Lock` to toggle Num Lock. |
| `F13` / `F14` / `F15` / `F16`, if present | Select all (`Ctrl+A`) / copy (`Ctrl+Insert`) / paste (`Shift+Insert`) / Backspace. These are the four positions above the K5 Pro keypad. |

## SpaceFn layer

![Superwork SpaceFn. Editing is on the left, I J K L move the caret, and the keypad controls the mouse. White keys inherit Base and dashed keys mark device controls.](assets/superwork-spacefn.svg)

Hold `Space` or `Menu` while pressing the physical keys below. Releasing the layer key returns to Base. **White keys inherit Base**, including `Insert` for M0 and the four physical arrows for ordinary cursor movement. Dashed outlines mark device controls with no output in the Windows profile.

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
| `F3` / `F4` | Windows app-launch keys for My Computer and Calculator. Windows controls which apps open. |
| `F7` / `F8` / `F9` | Previous track / play or pause / next track |
| `F10` / `F11` / `F12` | Mute / volume down / volume up |
| `Print Screen` | Toggle both Windows keys off or on for the current Kanata session (the photo’s *Lock Win*). |

### Numeric keypad

Hold SpaceFn for the mouse actions. Holding a direction accelerates the pointer. Holding a wheel key repeats one notch every 50 ms. The keypad `+` and `0` also work as held buttons for dragging.

| Key | Action | Key | Action |
| --- | --- | --- | --- |
| `7` / `9` | Wheel up / down | `8` / `5` | Move pointer up / down |
| `4` / `6` | Move pointer left / right | `1` / `3` | Back / forward buttons (4 / 5) |
| `0` / `+` | Left / right buttons (1 / 2) | `2` | Middle button (3) |
| `Num Lock` | Toggle Num Lock | `/`, `*`, `-`, `.`, `Enter` | Inherit their Base keypad actions |

### Device and Windows controls

The reference assigns screen brightness to `F1/F2`, keyboard backlight level to `F5/F6`, RGB toggle and mode to the `Scroll Lock/Pause` positions, and Bluetooth slots 1–3 and battery status to `F13`–`F16`. On Windows these SpaceFn positions are reserved. Use the keyboard’s own controls for these functions. In particular, holding SpaceFn with `F16` produces no Backspace. [Kanata WinIOv2 output](https://github.com/jtroo/kanata/blob/v1.12.0/src/oskbd/windows/mod.rs) · [K5 Pro firmware keymap](https://github.com/Keychron/qmk_firmware/blob/wireless_playground/keyboards/keychron/k5_pro/ansi/rgb/keymaps/via/keymap.c)

`SpaceFn+Delete` emits the three configured keys. To open the Windows security screen, use physical `Ctrl+Alt+Delete`. Windows handles that secure attention sequence separately. [Microsoft secure attention documentation](https://learn.microsoft.com/en-us/windows/win32/api/sas/nf-sas-sendsas)

## Base combos

Press both keys within 20 ms. These existing combos are active only on Base, so each SpaceFn editing key works independently.

| Keys | Action |
| --- | --- |
| `Z + X` / `X + C` | Undo (`Ctrl+Z`) / cut (`Ctrl+X`) |
| `C + V` / `V + B` | Copy (`Ctrl+C`) / paste (`Ctrl+V`) |
| `M + ,` / `M + .` / `, + .` | Volume down / volume up / mute |

## Files and references

| File | Purpose |
| --- | --- |
| [src/kanata.kbd](src/kanata.kbd) | Superwork runtime configuration |
| [Layout references](assets/keyboard-layout-editor-permalink.md) | Current diagrams and earlier layout-editor links |
| [Core layout](assets/kanata_core.kbd) / [expanded layout](assets/kanata_expand.kbd) | Earlier compact layout and experimental layers |

Configuration syntax and platform key names are documented upstream. [Kanata 1.12.0 guide](https://jtroo.github.io/config-1.12.0.html) · [Kanata key names](https://github.com/jtroo/kanata/blob/v1.12.0/parser/src/keys/mod.rs)
