# AgriConnect Design

Working design repository for the AgriConnect mobile benchmark: editable design
source, the generated `.fig` document, the static browser prototype, screen
previews, image assets, generation scripts and design documentation.

Everything here is **private** — do not publish it publicly.

## Layout

```
AgriConnect.fig      Editable design (source of truth for the canvas)
design.js            Design generator — the real source of truth (creates the .fig)
build.mjs            Regenerates AgriConnect.fig, previews/, Prototype.html
prototype.mjs        Assembles Prototype.html from exported screen fragments
Prototype.html       Generated static prototype (do not edit by hand)
previews/            Exported PNG screens (01-welcome … 05-bidding-counter-offer)
assets/              Photos used by the design
docs/                Design documentation (flows, references, product spec)
public/              Cloudflare Pages deployment root (index.html + _headers)
deploy.sh            One-command Pages deploy
```

**Rule:** edit `design.js`, never `AgriConnect.fig`, `Prototype.html` or
`previews/` directly — run `node build.mjs` and commit the regenerated output.

## Install OpenPencil

The CLI is installed per-user (no sudo):

```bash
npm config set prefix "$HOME/.local/npm-global"   # already set on this machine
npm install -g @open-pencil/cli
mkdir -p "$HOME/.local/bin"
ln -sf "$HOME/.local/npm-global/bin/openpencil" "$HOME/.local/bin/openpencil"
# ~/.local/bin must be on PATH (it is in fish/bash/zsh here)
openpencil --version
```

OpenPencil reads/writes native `.fig` files, so the desktop app is optional.
Node 20+ is required. No Docker, GUI or MCP server is needed for this workflow.

## Open and inspect designs

```bash
openpencil info AgriConnect.fig          # pages, nodes, fonts
openpencil tree AgriConnect.fig          # node hierarchy
openpencil find AgriConnect.fig --type TEXT
openpencil export AgriConnect.fig --node <id> -s 2 -o out.png
```

Or open `AgriConnect.fig` in the OpenPencil desktop app for visual editing.

## Run the prototype

Regenerate everything from source (design + previews + HTML):

```bash
node build.mjs
```

Then serve the static build locally:

```bash
cd public && python3 -m http.server 8080
# open http://localhost:8080
```

`Prototype.html` is fully self-contained (images inline), so it also works from
any static host or straight off the filesystem.

## Contribute

1. Branch: `git checkout -b <topic>` (e.g. `redesign-bidding`).
2. Edit `design.js`; never hand-edit generated files.
3. `node build.mjs` and review `git diff` — previews must change with the design.
4. Commit with the *why*, push, open a pull request.
5. Two-person work: see **Collaboration** below — one editor owns the shared
   room while the other reviews; avoid concurrent edits to the same file.

Do not commit secrets, credentials, client-confidential material or
machine-specific paths.

## Private review deployment

The guarded deployment is configured in
`.github/workflows/deploy-private-review.yml`. It runs prototype regression QA
and packages only the self-contained interactive prototype, review index and
security headers. The root `index.html` is the review index. The workflow only
deploys verified pushes to `main`; it requires the Cloudflare Access gate and
repository-scoped GitHub Actions configuration documented in that workflow.

Do not use `deploy.sh` for this private client review site. It is a legacy
direct upload path and does not enforce the protected GitHub workflow.

## Collaboration (real-time)

OpenPencil has built-in peer-to-peer rooms: open `AgriConnect.fig` in the
desktop app → share button → **Share this file** → send the
`cloud.openpencil.dev/rooms/<room-id>` link. No account or server; collaborators
get live cursors, follow mode, comments and voice. The room ties to the shared
tab/file, so keep a backup branch pushed before a long session.

## Accelerated prototype v1

- [Consolidated editable design](AgriConnect-Prototype-v1.fig)
- [Interactive browser prototype](Prototype.html)
- [Independent editable modules](modules/)
- [Application contact sheet](previews/AgriConnect-v1-contact-sheet.png)
- [Customer journey](docs/JOURNEY-V1.md) and [QA report](docs/QA-V1.md)

Run `node build.mjs` to regenerate v1 with OpenPencil CLI and ImageMagick. Run `node v1/test.mjs` to verify the trade model and route definitions.
