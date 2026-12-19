# Contributing

This is a single-creator production studio, but the repository follows the discipline of a small
engineering team because an AI coding agent works inside it.

## Ground rules

1. Read `AGENTS.md` before any change.
2. Read `docs/PROJECT_STATUS.md` and `docs/NEXT_TASKS.md` before continuing existing work.
3. One task at a time. Small, testable, verifiable changes.
4. Never rewrite a working module to make a new feature easier.
5. Never claim a test, render or export succeeded without verifying the output.

## Branches

```
main        stable, verified milestones
develop     integration
feature/*   individual changes
```

## Commits

```
feat: add deterministic timeline manager
fix: correct bridge deformation easing
docs: update animation catalog
test: cover frame timestamp conversion
perf: reuse materials across scenes
chore: update dependencies
```

Commits must contain only files belonging to this project.

## Code style

- TypeScript, strict mode where practical.
- English identifiers, comments and documentation.
- Arabic only in narration, on-screen text and user-facing reports.
- No `any` unless unavoidable and justified.
- No per-frame allocations in hot render paths.
- Deterministic animation only: state is a function of time.

## Media and assets

- Do not commit rendered videos, generated audio, caches or downloaded models.
- Commit only original, small, reusable assets with clear licensing.
- Record asset licences in the episode manifest.

## Review checklist

- [ ] Types compile.
- [ ] Tests pass.
- [ ] Representative frames captured and inspected.
- [ ] Browser console has no errors.
- [ ] Visual identity respected (palette, camera, materials).
- [ ] Documentation updated.
