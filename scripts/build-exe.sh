#!/usr/bin/env bash
# Builds the portable Windows + Linux viewers into dist/.
# Cross-compiling pulls the target Bun runtime once (~50 MB per target);
# the resulting exe is self-contained (~100 MB — it embeds the runtime).
set -euo pipefail
cd "$(dirname "$0")/.."

mkdir -p dist
bun build --compile --target=bun-windows-x64 app/serve.ts --outfile dist/FloppyStation-Library.exe
bun build --compile --target=bun-linux-x64 app/serve.ts --outfile dist/floppystation-library
ls -lh dist/
