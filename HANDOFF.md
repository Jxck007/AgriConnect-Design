# AgriConnect collaboration handoff

## Latest verified checkpoint

- Application/design candidate baseline: `codex/agriconnect-completion` at
  `098dcf2` (PR #3). No product redesign or feature work is in scope.
- OpenPencil CLI 0.17.0 is installed. On 2026-11-25, the approved read-only
  `openpencil documents list --json` call returned `[]`. The OpenPencil MCP
  bridge returned “app is not connected” and instructed us not to start or
  retry the app. No Cloud document ID, URL, workspace, or active tab was
  verified in this session. No live design edit was attempted.
- Real-time synchronization is **not verified**. No independent authenticated
  Cloud client test or reopen/persistence test was run. Do not report a
  canonical Cloud URL or claim that `AgriConnect-Master` is the verified remote
  identity based only on its local filename or earlier handoff notes.
- Existing shared Cloud work and collaborator edits remain untouched. The
  prototype package remains at `candidates/release-review/`; prior onboarding
  regression results are recorded in that package and were not rerun here.

## Resume sequence when the app is available

1. Run `openpencil documents list --json`. Select the Cloud-backed tab only
   after confirming its stable tab ID, Cloud URL/document ID, workspace, and
   saved/dirty state. Pass the ID explicitly for all reads and edits.
2. In a disposable private Cloud test document, add a unique temporary marker
   through the CLI and observe it in the desktop editor and a separately opened
   authenticated Cloud client. Edit from that second client, observe the edit
   through the explicitly targeted CLI, then close/reopen the disposable Cloud
   document and confirm persistence. Remove the test document/marker afterwards.
   Do not use the shared master for this test.
3. Only after the independent test passes, compare the latest candidate against
   the verified shared master and inspect existing collaborator work. Reconcile
   incrementally; never replace the master with a local FIG. Record conflicts
   and leave them untouched.
4. Verify a Cloud save and remote reopen before calling a design change
   published. Export a reviewed snapshot only after validating a non-repointing
   export on the disposable document; never use `documents save --path` on the
   shared Cloud tab.

## Backup and prototype integration status

- Official OpenPencil documentation says account access tokens can be used by
  scripts/CI as bearer tokens and reach the holder's documents, workspaces,
  versions, uploads, and Trash. It also documents a typed Cloud client and a CI
  publishing flow that deduplicates unchanged files. A safe AgriConnect
  Cloud-to-GitHub workflow is **not implemented**: exact supported read/export
  client calls, target identity, and token access have not yet been validated.
  Do not store a token in source or logs, and do not build a workflow around an
  undocumented endpoint. No GitHub-to-Cloud whole-document write is allowed.
- CLI help shows `openpencil export` can target a running-app document ID, but
  this was not exercised against a live tab. Validate it on the disposable
  document before using it for backups; `documents save --path` is known to
  repoint the tab and is prohibited for this purpose.
- Approved Cloud visual changes enter HTML through a reviewed, scoped code
  update and targeted prototype QA. Codex functional changes are reflected in
  Cloud through a reviewed incremental design edit. There is no tested
  arbitrary design-to-code synchronization.

## Current blocker

The user needs to open the OpenPencil desktop app with the authenticated Cloud
master available. Per the app's MCP response, do not attempt to launch the app
or retry MCP automatically. Until the live tab is available, connectivity,
independent synchronization, consolidation, remote publication, and the Cloud
snapshot automation remain unverified/unpublished. The isolated documentation
branch `codex/live-cloud-collaboration` is based on `098dcf2` and contains only
the collaboration-rule update in progress.
