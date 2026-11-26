# Collaborator setup

## Shared UI skills

The reviewed, pinned third-party skills are in `ai-config/skills/third-party/`:

- `impeccable` 4.11.1: interface critique and refinement.
- `frontend-design`: frontend implementation craft.
- `ui-ux-pro-max`: UX and accessibility reference data.

Install them through the agent's supported local skill mechanism by copying
each folder into its user skill directory (Codex: `~/.codex/skills/`). Keep
the folder names unchanged. Their source revisions, licenses, and pinning
notes are in `ai-config/THIRD_PARTY_SKILLS.md`. Existing AgriConnect skills in
`ai-config/skills/` remain in place and take precedence for product and design
decisions. Do not replace them with generic guidance.

## Design source and collaboration

The authoritative editable design is the shared Penpot Cloud file
`AgriConnect-Shared-Master-Candidate` in the Agri-Mobile team, AgriConnect
Migration project. Use the live Penpot MCP session for edits. Confirm the
editor is connected, read `high_level_overview`, then run a read-only
`execute_code` check for the exact file name and focused page before editing.
Make incremental edits and verify them with a fresh read. Never treat a local
`.fig`, generated prototype, or recovery document as the active design.

The functional HTML prototype and QA evidence live in this repository.
Review changes on the task branch and preserve the Account, monetization,
verification, and deployment work already merged into it. Do not edit
generated files by hand; use the documented build commands.

Read `AGENTS.md`, `docs/DESIGN.md`, `docs/PRODUCT_FLOWS.md`, and the relevant
AgriConnect skills before making changes. Use fictional information only.
