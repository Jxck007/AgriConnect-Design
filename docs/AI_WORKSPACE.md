# AgriConnect AI workspace contract

This repository documents the safe operating contract for the shared
AgriConnect design workspace. The editable source is the live OpenPencil Cloud
document; repository `.fig` files are reviewed snapshots only.

## Agents and prompts

**Design agent.** Use the live document and existing variables/components. Make
the smallest scoped change that completes the requested journey. Preserve
semantic layer names, auto layout, 48 px minimum hit targets, fictional data,
and the rules in `DESIGN.md`. Never regenerate or replace the Cloud document.

**Review agent.** Review correctness first, then accessibility, visual
consistency, interaction recovery, localization, and privacy. Report blockers
with node/page paths and a concrete fix. Treat unresolved product policy as a
decision, not an implementation detail.

**Vision review.** Inspect rendered frames at 360×800, 390×844, and 430×932.
Check clipping, overlap, hierarchy, contrast, focus visibility, touch targets,
Indic-script wrapping, and safe-area behavior. Do not approve from a screenshot
alone when an editable node inspection is available.

Use high reasoning for multi-screen flow changes and review; use medium
reasoning for token-preserving copy or spacing edits. Reduce motion in review
captures when possible.

## Supported transports

The working primary transport is the OpenPencil CLI (`openpencil` 0.17.0),
which connects to the running app through the discovered MCP socket. The
Codex stdio bridge is configured as `open_pencil` and must be tested with an
MCP `initialize` handshake before use. The local compatibility wrapper for the
HTTP bridge must remain intact. If the integrated MCP client is unavailable,
use the CLI and record the blocker; do not start a competing server.

The current shared document is discovered dynamically with:

```sh
openpencil documents list --json
openpencil tool call list_pages --document-id <discovered-id> --json --args '{}'
```

Do not use `openpencil documents save --path` for Cloud backup: v0.17.0
repoints the active tab to the local snapshot. The guarded
`scripts/snapshot-live.sh` fails closed until a non-repointing export operation
is available. Restore a tab showing `AgriConnect-Master` from the desktop share
room before future edits.

## Review gates

Every design change requires: live read, scoped edit, live lint, visual review,
and a prototype regression run. Offline checks are repeatable with:

```sh
./scripts/qa-offline.sh
```

Warnings are triaged, not hidden. Current live warnings are three 20×20 radio
outlines inside larger language-choice rows; the row is interactive, but the
indicator itself should be enlarged or padded in a future focused cleanup.
Informational findings are grouped into layout structure, pixel rounding,
default vector names, and hardcoded-but-token-matching colors.

## Collaboration and backups

Never edit the live document concurrently with another OpenPencil share-room
participant. Test synchronization only in a disposable document. Export a
temporary reviewed snapshot for GitHub, validate it, commit on the current
topic branch, and push without force. Never commit discovery files, tokens,
credentials, or temporary backup directories.

## Unverified / blocked

OpenPencil settings expose chat display, agent-step, preview, follow-agent,
and design-check controls, but not named Design/Review/Vision assignment
fields. Those assignments remain prompt-level configuration unless the desktop
UI exposes additional fields. Browser-to-desktop Cloud parity also requires a
visible browser/desktop session; CLI live synchronization is verified.
