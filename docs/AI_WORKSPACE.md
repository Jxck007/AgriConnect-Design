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

OpenPencil CLI 0.17.0 is the primary live transport when the desktop app is
running. Discover each open tab dynamically and explicitly target it:

```sh
openpencil documents list --json
openpencil pages --document-id <verified-cloud-tab-id> --json
openpencil tree --document-id <verified-cloud-tab-id> --page-id <page-id>
```

Confirm the tab is Cloud-backed, identify its Cloud URL/document ID and
workspace, and confirm its save state before editing. An empty tab list or
disconnected bridge means live design work is blocked. Do not start the app,
retry a disconnected MCP automatically, or fall back to offline FIG generation
when the request requires Cloud publication. Use MCP only when already
connected; pass document and page IDs explicitly there as well.

CLI help in 0.17.0 exposes an `openpencil export` command with
`--document-id`, but a live export and its effect on the active Cloud tab have
not been verified. Test it on a disposable Cloud document before relying on it.
Never use `openpencil documents save --path` on a shared Cloud tab: it repoints
the tab to the local path. Until safe export is verified, use the editor's
supported export flow or report the snapshot as unavailable.

## Review gates

Every design change requires: live read, scoped edit, confirmed remote save,
visual review, and a prototype regression run. A real-time synchronization claim
also requires a disposable test document, an independent authenticated Cloud
client, a reverse edit, and persistence after reopening. Offline checks are
repeatable with:

```sh
./scripts/qa-offline.sh
```

Warnings are triaged, not hidden. Historical lint counts and findings in older
handoffs are not assumed to describe the current Cloud document until it has
been identified and inspected.

## Collaboration and backups

Never edit the live document concurrently with another OpenPencil share-room
participant. GitHub is the private backup/source repository, not a design
canvas. A Cloud-to-GitHub backup must read the verified Cloud document through
the supported typed Cloud client or a verified non-repointing export, preserve
remote revision metadata, deduplicate unchanged snapshots, and never write
back to Cloud. Store any required access token only as a GitHub Actions secret;
tokens can reach the holder's documents, versions, uploads, and Trash. Never
commit discovery files, tokens, credentials, or temporary backup directories.

Prototype integration is reviewed, not automatic: approved Cloud visuals are
reflected through scoped HTML/source updates; approved functional changes are
reflected in Cloud through incremental design edits. Do not claim arbitrary
design-to-code synchronization.

## Unverified / blocked

The latest CLI document list returned no tabs and native OpenPencil MCP reported
that the app was disconnected. The actual authenticated Cloud document,
independent-client synchronization, remote persistence, safe live export, and
Cloud-to-GitHub backup automation are not verified. Do not reuse older handoff
claims as current evidence.
