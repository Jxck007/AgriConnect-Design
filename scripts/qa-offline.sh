#!/usr/bin/env bash
set -euo pipefail

repo_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$repo_dir"

echo "[qa] functional prototype regression"
node v1/test.mjs

echo "[qa] JavaScript syntax"
for file in v1/*.mjs *.mjs; do
  [ -f "$file" ] || continue
  node --check "$file"
done

if command -v openpencil >/dev/null 2>&1 && [ -f AgriConnect.fig ]; then
  echo "[qa] offline design lint"
  openpencil lint AgriConnect.fig --json > /tmp/agriconnect-openpencil-lint.json
  node -e 'const fs=require("fs"); const x=JSON.parse(fs.readFileSync("/tmp/agriconnect-openpencil-lint.json","utf8")); const m=x.messages||x.issues||[]; const errors=m.filter(i=>(i.severity||"").toLowerCase()==="error").length; console.log(`lint issues=${m.length} errors=${errors}`); if(errors) process.exit(1)'
else
  echo "[qa] OpenPencil lint skipped (CLI or snapshot unavailable)"
fi

echo "[qa] passed"
