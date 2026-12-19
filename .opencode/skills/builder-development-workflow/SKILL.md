---
name: builder-development-workflow
description: Development discipline for Builder Studio: inspect, change, verify, document, commit.
---

# Builder Development Workflow

Use for every code change in this repository.

## Loop

1. **Read** `AGENTS.md`, `docs/PROJECT_STATUS.md` and `docs/NEXT_TASKS.md`.
2. **Inspect** existing files before editing. Never regenerate what exists.
3. **Pick one task** from `docs/NEXT_TASKS.md` and mark it `IN_PROGRESS`.
4. **Implement** the smallest complete version.
5. **Verify** with real evidence: typecheck, tests, rendered frames, FFprobe.
6. **Document** updates to status, catalogs, known issues, changelog.
7. **Commit** with a conventional commit message.
8. **Report** in Arabic with file paths and evidence.

## Rules

- One task at a time; no drive-by refactors.
- Keep engine code separate from episode content.
- Do not delete or modify unrelated files.
- No `sudo`, no system-wide installs, no paid services without approval.
- No fake scripts or placeholder commands in `package.json`; add a command only when it works.
- If a check could not run, write `NOT CHECKED`; never imply success.

## Branching

`main` stable, `develop` integration, `feature/<name>` for larger changes.
Conventional commits: `feat:`, `fix:`, `docs:`, `test:`, `perf:`, `refactor:`, `chore:`.

## Definition of done

- [ ] Code exists and is reachable from a documented command
- [ ] Typecheck passes
- [ ] Relevant tests pass
- [ ] Output verified (frame inspected, file probed)
- [ ] Docs and catalogs updated
- [ ] Staged files inspected; no media, caches or secrets
