# Compaction and handoff

On compaction, retain only durable facts: live document identity and page,
uncommitted collaborator files, requested journey, exact edits made, QA
commands/results, lint counts, blockers and next safe action. Do not restate
large design files or invent completed verification.

Always preserve the rule: the live Cloud document is the source of truth;
repository `.fig` files are snapshots. Never use a temporary snapshot as the
editing target. Mention any manual handoff needed before continuing.
