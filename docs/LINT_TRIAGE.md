# Candidate design lint triage

OpenPencil's baseline candidate reported 887 findings: 9 warnings, 878 informational, 0 errors. The integrated candidate reports 1,164 findings: 9 warnings, 1,155 informational, 0 errors. The 277 additional informational findings follow vector import; no automatic lint fixes were applied.

| Baseline rule | Severity | Count | Triage |
| --- | --- | ---: | --- |
| touch-target-size | warning | 9 | All name the 20×20 radio outline inside a larger language or trading choice. These are indicator graphics; the browser's parent choice controls were checked at all three sizes. Keep the warning visible for editable-design review. |
| prefer-auto-layout | info | 70 | Existing frame structures; review when editing their layouts, not a bulk conversion. |
| pixel-perfect | info | 428 | Mostly fractional geometry in icons and existing artwork; rounding without visual review risks changing the drawing. |
| no-default-names | info | 324 | Primarily vectors and imported shapes; semantic naming is useful on edited components, not a reason to mutate all legacy paths. |
| no-hardcoded-colors | info | 41 | Token-matching and legacy artwork colors; inspect new component edits for binding rather than binding every path blindly. |
| no-empty-frames | info | 12 | Reserved inline feedback areas in onboarding and its state examples; retained for dynamic messages. |
| no-deeply-nested | info | 1 | Nested choice indicator vector; preserve the component hierarchy pending a focused component edit. |
| text-style-required | info | 1 | Existing `Text` on Benchmark screens; collaborator content is preserved. |
| consistent-radius | info | 1 | Three-pixel upload progress detail; no visible functional defect established. |

The browser matrix exposed separate compact-width defects in Back and review Edit controls, caused by scaling a 390 px canvas. HTML control bounds now remain at least 48 physical CSS pixels at 360 px. Choice controls also support arrow keys. The editable FIG retains its existing 390 px component geometry, so responsive and assistive-technology review remains necessary before client approval. Imported vector groups add informational naming, grouping, color and fractional-pixel findings; they require visual review, not blanket cleanup.
