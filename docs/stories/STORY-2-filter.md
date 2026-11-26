# STORY-2: Filter by priority

**As** someone planning my day,
**I want** to show only the tasks of one priority,
**so that** I can focus on what matters most.

## Acceptance criteria

1. Above the list there are four filter buttons: **All**, **High**, **Medium**, **Low**.
2. **All** is selected when the page opens.
3. Choosing a priority shows only the tasks with that priority; the others are hidden, not deleted.
4. The selected button is visibly highlighted and announced to screen readers (`aria-pressed`).
5. The counter ("N open of M") counts only the tasks currently shown.
6. The filtering logic lives in `src/tasks.js` as a pure function, with tests in `tests/`.
