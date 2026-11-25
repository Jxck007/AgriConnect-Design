# AgriConnect → Penpot Cloud migration report

## Result
The authoritative editable design is now the Penpot Cloud file
`AgriConnect-Shared-Master-Candidate` in team **Agri-Mobile**, project
**AgriConnect Migration**:
https://design.penpot.app/?screen=workspace&team-id=3db45ae8-1dfd-81ce-8008-fff0d02b9cc7&project-id=3db45ae8-1dfd-81ce-8009-0001dbc4e0cd&file-id=7d3e61e0-34c6-81f6-8009-0002743b7462

OpenPencil documents, `.fig` exports and generator outputs remain recovery-only.
`AGENTS.md` was updated accordingly in commit `2b106ee`.

## Source selection
- Latest implementation: commit `71d34d5` on `codex/agriconnect-completion` (PR #3 open/unmerged).
- Migration source: `recovery/final-2026-11-25/AgriConnect-Shared-Master-Candidate.fig`
  (same SHA as `work-v2.fig`), which preserves collaborator rev357 screens and
  monthly/annual membership copy from `71d34d5`, removes ten legacy wallet layer
  names, and excludes four prohibited payment frames.
- Converter review: `~/.hermes/cache/scratch/penpot-migration/converter-review.md`.
- Source audit: `~/.hermes/cache/scratch/penpot-migration/source-audit.md`.

## Conversion and import
- `AgriConnect-full-v2.penpot`: 13 pages, 9,877 shapes, 49 components, 29 tokens;
  structural validation passed; 9.5 MiB. Two source images were unavailable and
  empty/variable legacy nodes were represented as tokens or skipped.
- Imported through the Penpot UI into `AgriConnect Migration`; Penpot reported
  “1 file has been imported successfully” and the file lists all 13 pages:
  Benchmark screens, Components & states, Trading preference / Alternate
  selections, Phase 2 · Onboarding and authentication, Phase 2.5 · Interaction
  states, 02 · Buyer, 03 · Grower, 04 · Trade, 05 · Monetization, 06 · Account,
  Visual staging · recovered assets, Review · Empty states, External components.
- Temporary QA files created during verification were deleted; the project now
  contains only the migrated design.

## Hosted MCP setup
- Enabled **Account → Integrations → MCP Server** and generated the official MCP key.
- Key-bearing URL is stored only in owner-only `.env` files. Hermes config uses
  `${PENPOT_MCP_URL}`; Codex uses `/home/jack/.local/bin/penpot-mcp-bridge` with a
  stdio-to-HTTP wrapper. Config backups were taken before edits.
- `hermes mcp test penpot`: connected, 4 tools discovered.
- Fresh Codex read/write test: rectangle created, read back, deleted; page shape
  count returned to its original value. Report:
  `~/.hermes/cache/scratch/penpot-migration/codex-mcp-write-test.md`.

## Collaboration gate
- Jeevesh (`jeevesh2910@gmail.com`) is an Admin member of the Penpot team.
- Direction 1: MCP created rectangle `QA from Hermes`
  (`4861f2a1-1bb5-8053-8008-fffc8446a95a`); Jeevesh renamed it to
  `QA by Jeevesh`. Verified through MCP without a browser refresh.
- Direction 2: MCP created rectangle `QA from Hermes 2`
  (`47449af0-85b1-80cb-8008-fffedf1c5e91`); user confirmed Jeevesh saw it live in
  his editor without refreshing.
- The QA file was then deleted, so these test objects no longer exist.
- Note: the simultaneous-edit-to-separate-objects sub-check was not separately
  timed; both live directions were observed, and the user authorized proceeding.

## Outstanding
- Visual before/after render comparison against the pre-migration PNGs in
  `recovery/final-2026-11-25/` has not been completed. Structural QA passed and
  all pages/components are present, but font/image fidelity should be spot-checked
  in the Penpot editor.
- PR #3 remains open/unmerged; that is implementation work, not design migration.
- The automation browser session can reset and require re-authentication from the
  Hermes vault; the editor tab must show `MCP connected` before future AI edits.
