# AGENTS.md — shared design rules (both developers' AI agents)

Read this before touching anything in this repository. These rules apply equally
to human contributors and to coding agents (Hermes, Codex, etc.).

## Source of truth — Penpot Cloud first

- The authoritative editable design is the shared **Penpot Cloud** file
  `AgriConnect-Shared-Master-Candidate` in the **Agri-Mobile** team, project
  **AgriConnect Migration**:
  https://design.penpot.app/?screen=workspace&team-id=3db45ae8-1dfd-81ce-8008-fff0d02b9cc7&project-id=3db45ae8-1dfd-81ce-8009-0001dbc4e0cd&file-id=7d3e61e0-34c6-81f6-8009-0002743b7462
  Agents edit it through the hosted Penpot MCP server, not by regenerating a
  headless `.fig` file or re-importing a snapshot.
- Keep the Penpot editor tab open with **MCP connected** during any AI editing.
  The MCP key is personal and stored only in owner-only `.env` files; Hermes
  references it as `${PENPOT_MCP_URL}` and Codex uses a local stdio bridge.
  Never print, commit or screenshot the URL/key.
- The former **OpenPencil Cloud** document
  `12db2ae6-57f4-45e8-aa8e-6578858086b0`, its older sibling documents, and all
  local `.fig` exports are **recovery references only**. Do not edit or
  re-publish them as the active design. The OpenPencil MCP/skill remains
  installed for recovery until the Penpot setup is stable.
- GitHub remains backup storage and the source of interactive prototype code.
  Commit reviewed Penpot exports there only as snapshots, not as the editing
  surface.

### Mandatory preflight for Penpot design edits (Codex and agents)

1. Confirm the Penpot tab is open on the authoritative file and the toolbar
   shows `MCP connected`. If the plugin is disconnected, stop and report; do
   not fall back to a local `.fig`, an OpenPencil document or a generator.
2. Read `high_level_overview` and use `execute_code` read-only first: confirm
   `penpot.currentFile.name === 'AgriConnect-Shared-Master-Candidate'` and the
   focused page before modifying anything.
3. Make incremental edits through MCP in the connected file. Remove all test
   content before finishing and verify the final state with a fresh read.
4. A static `.penpot` import is not a collaboration migration. Live two-editor
   verification is required before calling any destination authoritative.

## Recovery-only OpenPencil artifacts

- Do not overwrite the former live document from `design.js`, `build.mjs` or
  `build-onboarding.mjs`; those generators and their `.fig` outputs are
  backup/prototype tooling only.
- If Penpot MCP is unavailable, report the blocker; do not resume editing the
  OpenPencil document without explicit human approval.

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

## Browser testing (verified toolchain)

- Use the already-installed Playwright at
  `/home/jack/.hermes/hermes-agent/node_modules/.pnpm/playwright@1.64.0/node_modules/playwright/index.mjs`
  and the verified Chromium executable at
  `/home/jack/.hermes/tools/chromium-1248/chrome-linux64/chrome`.
- Launch headless with that explicit `executablePath`; a basic smoke test has
  already passed. Do not install another browser/Playwright copy or download
  browsers unless this exact toolchain is genuinely missing.

## Parallel work

- Use separate branches and worktrees (`git worktree add ../agriconnect-<topic> -b <topic>`);
  two agents must never edit the same file at the same time.
- Multiple authenticated editors may work simultaneously in the shared Penpot
  file; MCP edits must be visible in the human editor and human edits visible
  through MCP without a refresh. Do not edit the recovery-only OpenPencil
  document instead.
- If a merge conflict lands in `design.js`, regenerate and re-verify — never
  resolve by copying generated artifacts over each other.

## Project coordination

- Use `ai-config/skills/agriconnect-project-management/SKILL.md` for shared
  Plane and GitHub coordination. Codex is the development agent and Hermes is
  the project coordination agent, subject to the user's task-specific direction.
- Read relevant Plane work items before starting; do not work on an item claimed
  by another developer. Record meaningful progress, blockers, testing evidence,
  and commit or PR references. Mark Done only after acceptance criteria are met.
- Preview bulk workspace changes for approval. Never delete Plane projects,
  pages or work items without explicit approval. Do not store credentials.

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
