---
name: open-pencil
description: Use the OpenPencil CLI as the primary transport for live document inspection and scoped editing.
---

Use `openpencil documents list --json` to discover the document ID dynamically.
Use `openpencil tool describe <name>` before unfamiliar tools and pass
`--document-id` explicitly. Prefer read-only inspection first: `list_pages`,
`get_current_page`, `get_page_tree`, `get_node`, `lint`.

Never call `documents save --path` on the shared Cloud tab: OpenPencil 0.17.0
repoints the tab to the local path. Use UI export/manual handoff for a FIG
snapshot until the CLI supports non-repointing Cloud export.
