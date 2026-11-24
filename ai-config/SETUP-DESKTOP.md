# Desktop setup

1. Open the shared Cloud file in OpenPencil and confirm the tab name is
   `AgriConnect-Master` before editing. If the tab shows a `/tmp` path or a
   dated snapshot name, close it without saving and reopen the shared Cloud
   file from the desktop share room.
2. Keep the local `openpencil-mcp-http` compatibility wrapper unchanged.
3. In OpenPencil chat, paste `ai-config/prompts/design-agent.md` as the Design
   instructions and `review-agent.md` as the Review instructions. Paste
   `compaction.md` into the workspace/project compaction or handoff field if
   available.
4. Import each `ai-config/skills/*/SKILL.md` through the app's supported skill
   import UI. If v0.17.0 has no skill importer, keep these Markdown files as
   the portable source and paste the relevant skill into the agent prompt.
5. Set reasoning to high for multi-screen design/review and medium for token or
   copy edits. v0.17.0 exposes chat display/step/preview controls but no named
   Design, Review or Vision assignment fields.
6. Verify future edits with `openpencil documents list --json`; use the
   dynamically returned Cloud document ID, never a snapshot path.
