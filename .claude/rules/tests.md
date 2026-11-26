---
paths:
  - "tests/**/*.js"
---

- Use `node:test` and `node:assert/strict` only.
- Write one test per acceptance criterion and name the test after the criterion.
- Test the pure functions in `src/tasks.js`; never load `app.js` or touch the DOM in tests.
