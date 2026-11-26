# AgriConnect AI workspace contract

The authoritative editable design is the Penpot Cloud file
`AgriConnect-Shared-Master-Candidate` in the Agri-Mobile team, AgriConnect
Migration project. GitHub is backup storage and the home of the functional HTML
prototype; local `.fig` exports and the former OpenPencil Cloud documents are
recovery references only.

## Before a Penpot edit

1. Keep the Penpot editor open on the canonical file and confirm `MCP connected`.
2. Read Penpot `high_level_overview`; use read-only `execute_code` to confirm
   `penpot.currentFile.name` is exactly `AgriConnect-Shared-Master-Candidate`
   and record the focused page.
3. Confirm a recoverable native Penpot version checkpoint before removing
   superseded frames. If no verified checkpoint operation is available, do not
   delete old material.
4. Edit incrementally in that live file, keep test content out of the final
   document, and verify the result with a fresh read and rendered inspection.

If the live Penpot connection is missing or points at another file, stop design
edits and report the blocker. Do not switch to OpenPencil, a `.fig` file, a
static import, or a generator as a substitute.

## Agents and source files

The design agent reads `docs/DESIGN.md`, `docs/PRODUCT_FLOWS.md`, and the
relevant AgriConnect skills. Those product rules take precedence over generic
design suggestions. Keep fictional identity and financial values. Preserve
verified registration, subscription, Account, and trading journeys.

The HTML source is maintained in `v1/`. Regenerate `Prototype.html` and
`prototype-map.json` with `node v1/build-html.mjs`; regenerate the review index
with `node scripts/build-review-index.mjs`. Never hand-edit these build outputs
or `public/`.

The review agent checks function first, then accessibility, visual consistency,
interaction recovery, localization, and privacy. Report concrete route and
screen names. Do not claim prototype connections or Penpot edits that were not
observed in the live file.

## Visual and functional QA

Review rendered screens at 360×800, 390×844, 430×932, and a short viewport with
the keyboard visible. Check clipping, hierarchy, contrast, native-script
wrapping, focus visibility, 48 px targets, keyboard-safe scrolling, reduced
motion, complete route paths, and working recovery states. Run the existing
functional suites and `./scripts/qa-offline.sh` before committing.

For Penpot edits, add live visual inspection and supported Penpot lint to the
HTML regression evidence. If Penpot is disconnected, label this gate blocked;
an offline snapshot or HTML screenshot is not Penpot verification.

## Skills and third-party code

Use the portable, reviewed skill copies in `ai-config/skills/third-party/` and
`ai-config/THIRD_PARTY_SKILLS.md` for collaborator setup and licenses. Keep
AgriConnect product/design/QA skills intact; generic skills do not override
them. Do not run unreviewed remote installation scripts or install unrelated
packages.

## Backups and release

Commit reviewed source and QA evidence on a topic branch. Generated previews
and exports are backups, not the active design surface. Never commit credentials,
tokens, private data, or real identity/bank details. Before any push, confirm the
repository visibility and ensure the intended material is not being made public.
