# FloppyStation

A PlayStation-1-style boot cinematic and game library for a very silly, very
real piece of hardware: a USB floppy drive where **each 1.44 MB disk is a
physical key that launches a PC game** when inserted.

- **[Game Library](https://thanukamax.github.io/floppystation/)** — infinite
  roulette shelf of the collection. Arrow keys, mouse wheel, click a sleeve,
  or fling on touch to spin it.
- **[Boot demo](https://thanukamax.github.io/floppystation/boot.html?state=boot&game=Final%20Fantasy%20III&serial=CF98-4CC6&library=Need%20For%20Speed%20Most%20Wanted%20Remaster%20Edition%7CFinal%20Fantasy%20I%7CFinal%20Fantasy%20II%7CFinal%20Fantasy%20III%7CFinal%20Fantasy%20IV%7CFinal%20Fantasy%20V%7CFinal%20Fantasy%20VI)**
  — the cinematic that plays on the real machine when a mapped disk goes in:
  CRT power-on → maker screen → FloppyStation logo → the shelf roulette-spins
  to the inserted game. Sound on. There is also an
  [unknown-disk screen](https://thanukamax.github.io/floppystation/boot.html?state=unknown&serial=DEAD-BEEF).

## How the real thing works

A PowerShell watcher (`DiskLauncher.ps1`, not in this repo) polls for a
floppy, reads its FAT volume serial, looks it up in `disk-map.json`, throws
`boot.html` fullscreen in a kiosk browser, and launches the mapped game
behind the cinematic. Disks are formatted and registered with a helper
script; the serial baked in at format time is the key.

## Portable viewer

`dist/FloppyStation-Library.exe` (built with `scripts/build-exe.sh`) is a
self-contained viewer you can hand to anyone: double-click, it serves the
gallery locally and opens your browser. ~100 MB because it embeds the Bun
runtime; the pages themselves are two dependency-free HTML files.

```sh
# rebuild (needs bun)
bash scripts/build-exe.sh
```

## Repo layout

- `index.html` — game library (single file, no dependencies)
- `boot.html`  — boot cinematic (single file, no dependencies)
- `app/serve.ts` — tiny embedded server for the portable viewer
- `scripts/build-exe.sh` — cross-compiles Windows + Linux viewers into `dist/`
