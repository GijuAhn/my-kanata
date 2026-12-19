# Kanata v1.13.0

[jtroo/kanata](https://github.com/jtroo/kanata/releases/tag/v1.13.0) published this stable release on 2026-12-18. This directory contains all six unmodified binary archives and the matching [source ZIP](kanata-1.13.0.zip) for [commit a8f5416](https://github.com/jtroo/kanata/commit/a8f541695c405f49488d5cb0f7694b1da3ebcb7f).

| Platform | x64 | ARM64 |
| --- | --- | --- |
| Windows | [Windows x64](windows-binaries-x64.zip) | [Windows ARM64](windows-binaries-arm64.zip) |
| Linux | [Linux x64](linux-binaries-x64.zip) | [Linux ARM64](linux-binaries-arm64.zip) |
| macOS | [macOS x64](macos-binaries-x64.zip) | [macOS ARM64](macos-binaries-arm64.zip) |

For Superwork on Windows x64, select `kanata_windows_tty_winIOv2_x64.exe` or `kanata_windows_gui_winIOv2_x64.exe`. Both builds have command execution disabled. Use the [Superwork configuration](../../src/kanata.kbd). The file `cfg_samples/kanata.kbd` inside the source ZIP is an upstream example.

## Verify the archives

The [SHA-256 manifest](sha256sums) was created for this repository. The six binary hashes match the [GitHub release asset digests](https://api.github.com/repos/jtroo/kanata/releases/tags/v1.13.0). The source hash was calculated locally from the [tag archive](https://codeload.github.com/jtroo/kanata/zip/refs/tags/v1.13.0) after checking its embedded commit ID.

From this directory, run `sha256sum -c sha256sums` on Linux or `shasum -a 256 -c sha256sums` on macOS. In PowerShell, run the following check.

```powershell
Get-Content -LiteralPath .\sha256sums | ForEach-Object {
    $expected, $file = $_ -split '  ', 2
    $actual = (Get-FileHash -LiteralPath $file -Algorithm SHA256 -ErrorAction Stop).Hash
    if ($actual -ne $expected) { throw "SHA-256 mismatch for $file" }
    Write-Output "OK  $file"
}
```

## License

Kanata is distributed under the [GNU Lesser General Public License v3](LGPL-3.0.txt) (`LGPL-3.0-only`), which incorporates the [GNU General Public License v3](GPL-3.0.txt). The [corresponding source](kanata-1.13.0.zip) includes the upstream build files, license notices and the MIT license for Keyberon in `keyberon/LICENSE`.
