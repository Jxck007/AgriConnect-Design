# AGENTS.md — shared design rules (both developers' AI agents)

Read this before touching anything in this repository. These rules apply equally
to human contributors and to coding agents (Hermes, Codex, etc.).

## Source of truth — live Cloud document first

- The authoritative collaborative design is the shared **OpenPencil Cloud**
  master, not a local `.fig` file or GitHub snapshot. Identify its Cloud URL,
  document ID, workspace, and open-tab ID at the start of every design task;
  do not infer identity from a filename or a previously active tab.
- Discover open tabs with `openpencil documents list --json`. Read and edit only
  after confirming the target is Cloud-backed and explicitly pass its
  `--document-id` (and `--page-id` where relevant). Use the live CLI bridge first
  and a connected OpenPencil MCP only when it is working. Never rely on an
  implicit current-document target for an edit.
- If discovery returns no document, MCP says the app is disconnected, or the
  bridge cannot reach the running app, stop live-design work and report that it
  is unpublished. Do not silently switch to generating or editing a local FIG
  when the task requires a live Cloud change. Continue independent application
  source work only when requested and keep it separate from design edits.
- Preserve unrelated collaborator changes. Inspect the target page and relevant
  nodes first; make scoped incremental edits; never replace the whole Cloud
  document with a generated file. Do not edit while another participant is
  making changes in the same share room.
- Verify a change was saved to Cloud before calling it complete. For a claim of
  real-time collaboration, also verify it from an independently opened
  authenticated Cloud client and verify the reverse direction. Record the
  document URL/ID and evidence. A local editor tab or successful local save is
  not proof of remote persistence.
- GitHub holds application source and reviewed, versioned Cloud snapshots; it is
  not a competing design canvas. Use offline FIGs only for testing, recovery,
  and reviewed backup. Never use them as an automatic Cloud overwrite source.

## Legacy generator source (offline tooling)

- **`design.js` is the legacy design source.** It generates `AgriConnect.fig`,
  `previews/*.png` and `Prototype.html` via `node build.mjs`.
- Never hand-edit `AgriConnect.fig`, `Prototype.html`, `previews/` or anything
  under `public/` — they are build artifacts and will be overwritten.
- Never edit generated files "just once"; if something looks wrong, fix
  `design.js` (or `prototype.mjs` for the page shell) and rebuild.

## Workflow

1. `git checkout -b <topic>` before any change. Never commit straight to `main`.
2. For a design request, discover and inspect the Cloud document before editing;
   use offline generators only when the task explicitly calls for an offline
   prototype or recovery artifact.
3. For an approved Cloud snapshot, use a non-repointing export to a versioned
   path and verify its remote revision first. `openpencil documents save
   --path` can repoint the active tab; never use it as a Cloud backup method.
   Do not claim a snapshot is current unless it came from the verified Cloud
   document.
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
