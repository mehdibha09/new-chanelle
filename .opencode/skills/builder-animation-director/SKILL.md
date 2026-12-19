---
name: builder-animation-director
description: Design clear, information-bearing motion and map it to deterministic animation functions.
---

# Builder Animation Director

Use after the storyboard, before writing scene code.

## Principles

- Motion must explain: assembly, force, failure, flow, scale or consequence.
- One dominant action per shot.
- Ease deliberately: `easeOutCubic` for arrival, `easeInOutCubic` for tests, linear only for
  constant motion such as a rolling wheel.
- Anticipation and settle only when they clarify weight.
- No idle bobbing, floating or decorative rotation.

## Timing

- Assembly: 0.4–0.8 s per component.
- Failure: 0.3–0.6 s, readable at 30 fps.
- Reveal: 1.0–2.0 s maximum.
- Hold the final state long enough to read it (≥ 0.5 s).

## Mapping

Pick functions from `docs/ANIMATION_CATALOG.md`. If a needed behaviour is missing, specify it:
name, inputs, expected visual result, edge cases, then add it to the catalog and implement it once.

## Deformation honesty

- Illustrative bending is allowed but must not be labelled as a validated simulation.
- If a number is shown, it comes from the claim registry.
- Stress colors are qualitative unless backed by a real analysis.

## Output

`06_animations/motion_plan.md` with per-shot: animation id, params, start/end time, easing,
what the viewer should understand after it.

## Rules

- State must be a pure function of time; no incremental updates.
- Reuse existing animations before creating new ones.
- Test the extremes: t=0, mid-action, final frame.
