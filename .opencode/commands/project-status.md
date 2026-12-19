---
description: Show the current project status, active task, blockers and next action.
agent: producer
---

Report project status: $ARGUMENTS

Steps:

1. Read `docs/PROJECT_STATUS.md`, `docs/NEXT_TASKS.md`, `docs/KNOWN_ISSUES.md` and
   `git status --short`.
2. Check which documented files actually exist.
3. Summarize: implemented, in progress, pending, blocked, unverified.
4. Never report untested work as complete.
5. Reply in Arabic with a short table and the single next recommended action.
