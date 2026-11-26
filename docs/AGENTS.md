# AgriConnect contributor instructions

Read the repository-root `AGENTS.md` first. It contains the binding source of
truth, Penpot preflight, branch, generated-file, privacy, and QA rules.

## Product and design

- Read `DESIGN.md` and `PRODUCT_FLOWS.md`; preserve their Harvest Ledger
  tokens, established routes, verification behavior, and fictional data.
- The active editable design is the shared Penpot Cloud file
  `AgriConnect-Shared-Master-Candidate`. Confirm its live MCP session and exact
  file name before edits. The old OpenPencil/Figma/snapshot directions in older
  prompts are superseded by the repository-root `AGENTS.md`.
- Create a recoverable native Penpot version checkpoint before removing any
  superseded design. Do not keep duplicate active onboarding collections.
- Use native, editable, responsive layouts and semantic names. Connect
  interactions only where the live Penpot MCP supports them and verify them in
  presentation mode. Never describe static frames as a prototype.

## HTML prototype and review

- Implement in `v1/` and regenerate with `node v1/build-html.mjs`; rebuild the
  review index with `node scripts/build-review-index.mjs`.
- Do not hand-edit generated `Prototype.html`, `prototype-map.json`, previews,
  `.fig` exports, or `public/` artifacts.
- Review rendered UI at 360×800, 390×844, 430×932, and a short keyboard-height
  viewport. Check keyboard focus, touch targets, responsive wrapping, contrast,
  reduced motion, errors, recovery paths, and route completeness.
- Run `./scripts/qa-offline.sh` and the affected browser regression suites.
  Report Penpot checks separately; offline HTML QA cannot stand in for a live
  Penpot review.

Use only fictional identity and financial information. Preserve user changes,
latest main, monetization, Account behavior, and deployment configuration.
