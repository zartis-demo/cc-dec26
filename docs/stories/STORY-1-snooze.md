# STORY-1: Snooze a task

**As** someone with too many tasks today,
**I want** to snooze a task until tomorrow,
**so that** it leaves my list now and comes back when I can act on it.

## Acceptance criteria

1. Every open task has a **Snooze** button next to **Delete**.
2. Snoozing hides the task until the start of the next day.
3. Above the list, a line reads **"Snoozed: N"** when at least one task is hidden, and disappears when none are.
4. A snoozed task comes back automatically once its snooze time has passed.
5. The snooze logic lives in `src/tasks.js` as pure functions, with tests in `tests/`.

## Out of scope

- Choosing a custom snooze date.
- Remembering snoozed tasks after a page reload (see STORY-3).
