# AGENTS.md — shared design rules (both developers' AI agents)

Read this before touching anything in this repository. These rules apply equally
to human contributors and to coding agents (Hermes, Codex, etc.).

## Source of truth — live Cloud document first

- The authoritative editable design is the shared **OpenPencil Cloud** document
  (`AgriConnect-Master.fig`), edited live in the desktop editor / web app. Agents
  edit that live document through the local MCP bridge, not by regenerating a
  headless `.fig` file.
- Never overwrite the live document from `design.js`, `build.mjs` or
  `build-onboarding.mjs`. Generator scripts are **backup/prototype tooling only**;
  their `.fig` outputs are snapshots, not the source of truth.
- GitHub remains backup storage and the source of interactive prototype code.
  Commit live-document exports there only as reviewed snapshots.

## Legacy generator source (backup tooling)

- **`design.js` is the legacy design source.** It generates `AgriConnect.fig`,
  `previews/*.png` and `Prototype.html` via `node build.mjs`.
- Never hand-edit `AgriConnect.fig`, `Prototype.html`, `previews/` or anything
  under `public/` — they are build artifacts and will be overwritten.
- Never edit generated files "just once"; if something looks wrong, fix
  `design.js` (or `prototype.mjs` for the page shell) and rebuild.

## Workflow

1. `git checkout -b <topic>` before any change. Never commit straight to `main`.
2. Rebuild with `node build.mjs`; check `git status` shows only intended files.
3. Inspect before committing:
   - `openpencil info AgriConnect.fig` / `openpencil tree AgriConnect.fig`
   - `openpencil lint AgriConnect.fig` — fix new issues you introduced
   - open `public/index.html` in a browser and click through all five screens
4. Commit messages explain *why*, reference the screen/flow when relevant.
5. Push and open a PR. No force pushes, no `--no-verify`, no direct pushes to
   `main`. Destructive git needs explicit human approval.

6. Use [docs/AI_WORKSPACE.md](docs/AI_WORKSPACE.md) for the agent prompts,
   transport fallback, review gates and backup contract. Run
   `./scripts/qa-offline.sh` before committing documentation or prototype
   changes. The portable prompt and skill kit lives in `ai-config/`; use
   `SETUP-DESKTOP.md` for exact manual setup.

## Parallel work

- Use separate branches and worktrees (`git worktree add ../agriconnect-<topic> -b <topic>`);
  two agents must never edit the same file at the same time.
- Only one person opens an OpenPencil share room per session; the other
  collaborates via PR review, not simultaneous writes.
- If a merge conflict lands in `design.js`, regenerate and re-verify — never
  resolve by copying generated artifacts over each other.

## Design rules (keep consistent)

- Colours, spacing and radii come from the `color` and `unit` maps at the top of
  `design.js`. Add a token there instead of hard-coding new hex values.
- Screens are named `<nn>-<slug>` and exported in `result.screens`; views map to
  prototype sections. Keep numbering sequential.
- Controls are built through the `auto()` helper — do not invent new control
  styles outside it.
- Assets go in `assets/`; reference them by filename, not absolute paths.
- Text must stay inside its frame; keep min target sizes >= 44 px.

## Hygiene

- Private repo: never publish designs, docs, screenshots or links publicly.
- Never commit `.env`, credentials, tokens, personal data or client-confidential
  material; `.gitignore` covers the common cases — extend it if needed.
- No system-wide installs or upgrades without asking; this toolchain is
  user-local (`~/.local`), no Docker, no GUI, no extra MCP servers.
- Don't purchase services, domains or seats.
