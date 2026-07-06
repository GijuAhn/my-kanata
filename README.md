# my-kanata

> A SpaceFn-based keyboard layout centered on a single layer, optimized for programming and writing.

## Why This Layout

- Mnemonic key placement minimizes the cognitive cost of recalling and locating keys.
- Core editing and navigation keys stay close to the home row.
- The left hand handles editing; the right hand handles navigation.
- Timing-sensitive behavior is limited to `Space`, `Shift`, `RAlt` tap-holds, and base-layer combos.

## Quick Map

| Area                 | Behavior                                                       |
| -------------------- | -------------------------------------------------------------- |
| Base typing          | QWERTY-style typing, with `CapsLock` mapped to `Left Ctrl`     |
| `Space` tap          | Normal Space                                                   |
| `Space` hold         | Momentary `SpaceFn` layer                                      |
| Left-hand `SpaceFn`  | Brackets, Esc/Enter/Tab, Alt/Space, editing, clipboard, clicks |
| Right-hand `SpaceFn` | Home, End, arrows, Page Up/Down, system keys, app switching    |
| Base combos          | Undo, cut, copy, paste, volume control                         |
| Safety rule          | Base combos are disabled inside `SpaceFn`                      |

## Files

| Path                       | Purpose                                            |
| -------------------------- | -------------------------------------------------- |
| `src/kanata.kbd`           | Runtime config loaded by Kanata                    |
| `assets/kanata_core.kbd`   | Core reference copy                                |
| `assets/kanata_expand.kbd` | Expanded backup with unused or experimental layers |

## Diagram Guide

The compact diagrams follow a Leopold FC660M-style physical layout.
Labels are shortened to keep the README readable on GitHub.

## Base Layer

The base layer stays close to QWERTY, with a few tap-hold edits:

- `CapsLock` acts as `Left Ctrl`.
- The physical `Insert` key selects the current line via `Home`, then `Shift+End`.
- Left/Right Shift tap `(`/`)` and hold as Shift.
- Right Alt taps as RAlt and holds as Shift.

```text
+-----+-----+-----+-----+-----+-----+-----+-----+-----+-----+-----+-----+-----+-------+ +-----+
|  `  |  1  |  2  |  3  |  4  |  5  |  6  |  7  |  8  |  9  |  0  |  -  |  =  | Bspc  | |SelLn|
+-----+-----+-----+-----+-----+-----+-----+-----+-----+-----+-----+-----+-----+-------+ +-----+
+-------+-----+-----+-----+-----+-----+-----+-----+-----+-----+-----+-----+-----+-----+ +-----+
|  Tab  |  Q  |  W  |  E  |  R  |  T  |  Y  |  U  |  I  |  O  |  P  |  [  |  ]  |  \  | | Del |
+-------+-----+-----+-----+-----+-----+-----+-----+-----+-----+-----+-----+-----+-----+ +-----+
+---------+-----+-----+-----+-----+-----+-----+-----+-----+-----+-----+-----+---------+
|  LCtrl  |  A  |  S  |  D  |  F  |  G  |  H  |  J  |  K  |  L  |  ;  |  '  |  Enter  |
+---------+-----+-----+-----+-----+-----+-----+-----+-----+-----+-----+-----+---------+
+-----------+-----+-----+-----+-----+-----+-----+-----+-----+-----+-----+-----------+   +-----+
|  LS / (   |  Z  |  X  |  C  |  V  |  B  |  N  |  M  |  ,  |  .  |  /  |  RS / )   |   | Up  |
+-----------+-----+-----+-----+-----+-----+-----+-----+-----+-----+-----+-----------+   +-----+
+-------+-------+-------+-----------------------------+-------+-------+-------+   +-----+-----+-----+
| LCtrl | LMeta | LAlt  |            SpaceFn          | LS/RA | RMeta | RCtrl |   |Left |Down |Right|
+-------+-------+-------+-----------------------------+-------+-------+-------+   +-----+-----+-----+
```

## SpaceFn Layer

Hold `Space` for this layer. Release it to return to base.
`▽` means transparent/pass-through: the key keeps its base-layer behavior.

```text
+-----+-----+-----+-----+-----+-----+-----+-----+-----+-----+-----+-----+-----+-------+ +-----+
|  ▽  | F1  | F2  | F3  | F4  | F5  | F6  | F7  | F8  | F9  | F10 | F11 | F12 |   ▽   | |  ▽  |
+-----+-----+-----+-----+-----+-----+-----+-----+-----+-----+-----+-----+-----+-------+ +-----+
+-------+-----+-----+-----+-----+-----+-----+-----+-----+-----+-----+-----+-----+-----+ +-----+
|   ▽   |  [  |  ]  | Esc | Ret | Tab | Ins |PgUp |  ↑  |PgDn |PrtSc|Prev |Next |  ▽  | |  ▽  |
+-------+-----+-----+-----+-----+-----+-----+-----+-----+-----+-----+-----+-----+-----+ +-----+
+---------+-----+-----+-----+-----+-----+-----+-----+-----+-----+-----+-----+---------+
|    ▽    | Alt | Spc | Del |Bspc |SelLn|Home |  ←  |  ↓  |  →  | End |  ▽  |    ▽    |
+---------+-----+-----+-----+-----+-----+-----+-----+-----+-----+-----+-----+---------+
+-----------+-----+-----+-----+-----+-----+-----+-----+-----+-----+-----+-----------+   +-----+
|     ▽     |RClk |LClk |Copy |Paste|Break|  =  |  -  | C←  | C→  |Menu |     ▽     |   | M↑  |
+-----------+-----+-----+-----+-----+-----+-----+-----+-----+-----+-----+-----------+   +-----+
+-------+-------+-------+-----------------------------+-------+-------+-------+   +-----+-----+-----+
|   ▽   |   ▽   |   ▽   |               ▽             |   ▽   |   ▽   | CapLk |   | M←  | M↓  | M→  |
+-------+-------+-------+-----------------------------+-------+-------+-------+   +-----+-----+-----+
```

## SpaceFn Key Reference

| Group              | Physical keys         | `SpaceFn` action                                 | Mnemonic                                                 |
| ------------------ | --------------------- | ------------------------------------------------ | -------------------------------------------------------- |
| Function keys      | `1`..`=`              | `F1`..`F12`                                      | Number row becomes the function row                      |
| Basic control      | `E` / `R` / `T`       | Escape / Enter / Tab                             | `E`=Escape, `R`=Return, `T`=Tab                          |
| Brackets           | `Q` / `W`             | `[` / `]`                                        | Bracket pair from left to right: `Q` opens, `W` closes   |
| System keys        | `Y` / `P`             | Insert / PrintScreen                             | `Y`=Yank/insert point, `P`=PrintScreen                   |
| Arrow cluster      | `I` / `K` / `J` / `L` | Up / Down / Left / Right                         | `IJKL` arrow diamond: `I` above `K`, `J` left, `L` right |
| Page movement      | `U` / `O`             | Page Up / Page Down                              | `U`=page Up, `O`=page dOwn                               |
| Line edges         | `H` / `;`             | Home / End                                       | `H`=Home, `;`=end-of-line punctuation                    |
| App switching      | `[` / `]`             | Previous / next app: `Alt+Shift+Esc` / `Alt+Esc` | Bracket direction: `[` previous, `]` next                |
| Left-hand editing  | `D` / `F` / `G`       | Delete / Backspace / Select current line         | `D`=Delete, `F`=Fix typo backward, `G`=Grab line         |
| Clipboard          | `C` / `V`             | Copy / paste via `Ctrl+Insert` / `Shift+Insert`  | `C`=Copy, `V`=paste by `Ctrl+V` muscle memory            |
| Modifier and Space | `A` / `S`             | Left Alt / Space                                 | `A`=Alt, `S`=Space                                       |
| Mouse clicks       | `Z` / `X`             | Mouse right / left click                         | `Z`=secondary click, `X`=click/select target             |
| Symbols and pause  | `B` / `N` / `M`       | Pause/Break / `=` / `-`                          | `B`=Break, `N`=Name binding, `M`=Minus                   |
| Word movement      | `,` / `.`             | Ctrl+Left / Ctrl+Right                           | `,`=`<` previous word, `.`=`>` next word                 |
| Menu               | `/`                   | Context Menu                                     | `/?`=help/context menu                                   |
| Mouse movement     | Arrow keys            | Accelerated mouse movement                       | Arrow keys move the pointer in the same direction        |
| CapsLock toggle    | `Right Ctrl`          | CapsLock                                         | Right-side control toggles CapsLock state                |

## Base Combos

These combos work on base only.
They are disabled inside `SpaceFn`, so fast edit chords stay deterministic.

| Keys    | Action          |
| ------- | --------------- |
| `Z + X` | Undo: `Ctrl+Z`  |
| `X + C` | Cut: `Ctrl+X`   |
| `C + V` | Copy: `Ctrl+C`  |
| `V + B` | Paste: `Ctrl+V` |
| `M + ,` | Volume down     |
| `M + .` | Volume up       |
| `, + .` | Mute            |

## References

- Kanata project: https://github.com/jtroo/kanata
- Kanata configuration guide: https://github.com/jtroo/kanata/blob/main/docs/config.adoc
- Kanata key names source: https://github.com/jtroo/kanata/blob/main/parser/src/keys/mod.rs
