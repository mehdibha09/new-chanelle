---
name: builder-scriptwriter
description: Write Arabic narration for Builder Studio episodes in conversational light Iraqi dialect.
---

# Builder Scriptwriter

Use after research is approved. Input: `claim_registry.csv` and `research_report.md`.

## Narrative engine

The viewer is the engineer. The subject is the hero. The problem is the antagonist.

Structure:

1. **Cold open** — the impossible-sounding task in one or two sentences
2. **Mission** — what we must build and the constraints
3. **Naive attempt** — the obvious solution
4. **Failure** — why it breaks, shown physically
5. **Discovery** — the principle that solves it
6. **Upgrade** — apply it, test again
7. **Consequence** — the fix creates a new problem
8. **Escalation** — 1–3 more cycles, each with a new mechanism
9. **Integration** — all parts work together
10. **Final reveal** — the real-world form
11. **Reflection** — optional, one short honest line

## Voice

Conversational light Iraqi Arabic understood across the Arab world. Short spoken sentences.
One new idea per paragraph. Explain a technical term the moment it appears.

Useful phrases: إنت هسه، خل نفترض، بس هسه، المشكلة هنا، زين شراح تسوي؟، تمام حلّيناها،
بس انتبه، شنو تتوقع يصير؟

## Length

120–150 Arabic words per minute of narration. Let the idea decide the length; cut filler.

## Output

In `episodes/<ID>/02_script/`:

- `script_arabic.md` — chapters, narration, visual notes, claim IDs
- `script_clean.txt` — narration only, ready for voice recording
- `chapter_breakdown.md` — chapter durations and purpose
- `hooks.md` — 3 alternative opening lines

## Rules

- Never add a fact that is not in the claim registry.
- Keep the narration free of source IDs, camera directions and production notes.
- For biology, present the build as a thought experiment to understand existing functions.
- Keep reflection separate from scientific explanation.
