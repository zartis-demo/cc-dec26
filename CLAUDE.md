# Focus

A tiny task list in plain HTML, CSS and JavaScript, used for workshop exercises.

## Run and test

- Run: open `index.html` in a browser. No build step, no server.
- Test: `npm test` (Node's built-in test runner; nothing to install).

## Where things live

- `src/tasks.js`: all task logic as pure functions. No DOM. Exposed as `window.Tasks` in the browser and `module.exports` in Node.
- `app.js`: the UI only. It calls `window.Tasks` and re-renders with `render()`.
- `tests/`: `node:test` and `node:assert/strict`, one file per module.
- `docs/stories/`: backlog stories with acceptance criteria. `docs/plans/`: plans you write, one per story.

## Rules

- Never add a dependency, a build step or a network call.
- New logic goes in `src/tasks.js` as a pure function with a test; `app.js` only wires it to the page.
- Keep the existing code style: two-space indent, single quotes, no frameworks.
- Do not edit `docs/stories/`; they are the product owner's.
