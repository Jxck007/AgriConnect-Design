#!/usr/bin/env bash
set -euo pipefail

cat >&2 <<'MSG'
Live FIG snapshot export is intentionally blocked here.
OpenPencil 0.17.0 `documents save --path` repoints the active Cloud tab to a
local file. Use the desktop app's reviewed export flow, or commit an existing
validated snapshot; never automate save-to-path on the shared tab.
MSG
exit 2
