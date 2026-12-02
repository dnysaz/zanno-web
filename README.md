# zanno-web

Static landing page for [zanno](https://github.com/dnysaz/zanno), a tiny
terminal-first text editor written in Rust. Published at
https://dnysaz.github.io/zanno-web/.

The page content mirrors the zanno README: features, install, usage, keys,
find/replace behavior, notes and MIT license. Keep the two in sync whenever
zanno changes. The `install.sh` and `install.ps1` files here are copies of the
canonical scripts in the zanno repo; `.github/workflows/sync-install.yml`
refreshes them automatically every 6 hours (and can be run manually).

## Install zanno

### macOS / Linux

```bash
curl -fsSL https://dnysaz.github.io/zanno-web/install.sh | sh
```

This downloads the prebuilt binary for your OS/architecture from the latest
GitHub release and installs `zanno` plus the `zn` alias into `~/.cargo/bin`.
It also adds that directory to your shell profile, so new terminals can run
`zanno` without any manual `PATH` setup. If no prebuilt binary matches, it
falls back to `cargo install --git https://github.com/dnysaz/zanno`.

> **Using the same terminal right after installing?** The installer writes the
> new `PATH` into your shell profile, but the shell you launched it from has
> already read the old profile. Run `source ~/.bashrc` (zsh:
> `source ~/.zshrc`, fish: `source ~/.config/fish/conf.d/zanno.fish`), or open a
> new terminal. This is only needed once; later logins load the `PATH`
> automatically.

```bash
ZANNO_VERSION=v0.1.9 sh install.sh              # pin a version
ZANNO_INSTALL_DIR=/usr/local/bin sh install.sh  # change destination
ZANNO_NO_MODIFY_PATH=1 sh install.sh            # do not touch shell profiles
```

### Windows PowerShell

```powershell
irm https://dnysaz.github.io/zanno-web/install.ps1 | iex
```

The PowerShell one-liner adds the install directory to your user `PATH`
automatically. Set `$env:ZANNO_NO_MODIFY_PATH = "1"` before running it to skip
that step.

### Local checkout

```bash
cd zanno
./install.sh        # or: .\install.ps1 on Windows
```

or directly:

```bash
cargo install --path . --force
```

Prebuilt archives for Linux x86_64, macOS arm64, macOS x86_64 and Windows x86_64
are attached to every version tag. Each contains both `zanno` and `zn`, with
`checksums.txt` alongside: https://github.com/dnysaz/zanno/releases

After the first install, `zanno update` (or `zn update`) upgrades to the latest
release in place — no need to run the installer again.

Long lines soft-wrap on whole words with a right margin, `Ctrl/Cmd+Q` asks
`Y`/`N` before discarding unsaved changes, and `zn image.jpg` opens a
fullscreen viewer: native iTerm2/Kitty/Sixel graphics where supported, with a
colored half-block fallback for Terminal.app.

## Preview locally

No build step, no dependencies:

```bash
cd zanno-web
python3 -m http.server 8000
# open http://localhost:8000
```

Files: `index.html`, `style.css`, `script.js`, `favicon.svg`.

## License

MIT, same as zanno.
