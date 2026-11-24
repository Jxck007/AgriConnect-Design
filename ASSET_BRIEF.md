# Asset brief

The visual agent should inspect the live layers before placement and retain existing collaborator work. Dimensions below are design targets from the existing v1 generator; confirm the live frame bounds before editing. Crops should keep produce identifiable and avoid text baked into the image.

| Asset ID | Target screen and layer | Subject | Aspect ratio and dimensions | Art direction | Existing or new | Placement and crop |
| --- | --- | --- | --- | --- | --- | --- |
| PRODUCE-MANGO | Buyer market; lot details; Grower listing details; `Produce photograph` and mango lot component | Alphonso mangoes in market crates | Detail 350 × 174 (1.99:1); market 350 × 158 (2.22:1); card sizes vary | Natural Indian produce market, clear and credible | `assets/mango-market.jpg` | Fill existing image container; center on fruit, preserve legibility at card size. |
| PRODUCE-TOMATO | Buyer market and Grower inventory; `Produce lot / Nashik tomatoes` | Fresh Nashik tomatoes in crates | Card sizes vary; request source at least 700 × 350, landscape 2:1 | Consistent light and realism with mango image | `assets/nashik-tomatoes.jpg` | Fill card image area; keep tomatoes in the focal crop. |
| LISTING-PHOTO | Grower photo and quality / listing review; `Produce photograph` | Representative produce selected by grower | 350 × 171 (2.05:1), source at least 700 × 342 | Clear documentary product photography | Reuse produce assets for prototype; new user-provided images in production | Fill container; do not imply that the example is a real upload. |

Existing responsive prototype detail images use a 1.75:1 container with `object-fit: cover`; align the final design and implementation after visual review. Avoid sourcing additional illustrations until the visual agent identifies a specific need.
