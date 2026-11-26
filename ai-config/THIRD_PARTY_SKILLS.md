# Third-party UI skill provenance

These skills supplement the AgriConnect product and design rules; they do not
override `AGENTS.md`, `docs/DESIGN.md`, or the AgriConnect skills.

| Skill | Installed version / source revision | License | Local contents |
|---|---|---|---|
| Impeccable | 4.11.1; `pbakaus/impeccable` `2fc5e1459efbbf06d92c7306517c286bf12490cf` | Apache-2.0 ([source license](https://github.com/pbakaus/impeccable/blob/2fc5e1459efbbf06d92c7306517c286bf12490cf/LICENSE)) | Full skill, references, launcher, pinned engine checksum manifest and upstream `LICENSE` text |
| UI UX Pro Max | `nextlevelbuilder/ui-ux-pro-max-skill` `3442615dcc7dcb3f70a1c9f69d5c287f37db023e` | MIT ([source license](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/3442615dcc7dcb3f70a1c9f69d5c287f37db023e/LICENSE)) | Full skill, local search data, scripts and upstream `LICENSE` text |
| Frontend Design | Anthropic skills `e4bb5d960d87126ff3b3a8af1a104b7db67560ba`, `skills/frontend-design` | Apache-2.0 ([skill license](https://github.com/anthropics/skills/blob/e4bb5d960d87126ff3b3a8af1a104b7db67560ba/skills/frontend-design/LICENSE.txt)) | Skill instructions and upstream `LICENSE.txt` |

## Review and runtime

- Impeccable is a self-contained shell launcher and pinned binary engine. Its
  checked-in `scripts/engine-checksums.txt` records the platform digests; no
  Node package or unreviewed remote install script is needed. This environment
  did not permit its launcher to execute directly, so its command context was
  not loaded. Use its references alongside project context instead.
- UI UX Pro Max search uses Python 3 standard library, with bundled local
  datasets. No external package installation is required.
- Frontend Design is instructional content and requires no runtime dependency.
- No network-fetching installer was run. Full local copies are kept in
  `ai-config/skills/third-party/` for collaborator setup. Each portable skill
  folder includes its upstream license text; source links point to the exact
  reviewed revisions.

## Applied project guidance

UI UX Pro Max's local design-system query returned a minimal, spacious,
high-contrast direction and emphasized visible focus, reduced motion, and
legible CTA text. Its generic palette and font suggestion were not applied:
the project already has the Harvest Ledger palette and Manrope/Noto Sans in
`docs/DESIGN.md`, which are the product source of truth. Its bundled UX rules
were checked for labeled fields, input-specific mobile keyboards, blur-time
validation, keyboard focus visibility, and reduced-motion handling.
