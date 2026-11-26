# cc-dec26: practice repository for the Claude Code workshop

**Focus** is a tiny task list written in plain HTML, CSS and JavaScript. It exists only so that everyone in the workshop can try the same exercises on the same code.

## Safe to download

- **No dependencies.** There is nothing to `npm install`, and no install scripts.
- **No build step.** The files you see are the files the browser runs.
- **No network calls.** The app never contacts a server; everything stays in your browser.
- **No data.** No customer or company data, only three sample tasks.

## Get it

```bash
git clone https://github.com/zartis-demo/cc-dec26.git
cd cc-dec26
```

No Git? Use **Code → Download ZIP** on GitHub and unzip it.

## Run it

Open `index.html` in any browser. That is all.

## Test it (optional)

Needs Node.js 20 or later. Nothing is downloaded: it uses Node's built-in test runner.

```bash
npm test
```

## What is inside

| Path | What it is |
| --- | --- |
| `index.html`, `styles.css` | The page |
| `app.js` | The user interface: renders the list and handles clicks |
| `src/tasks.js` | The task logic: pure functions, no DOM, easy to test |
| `tests/tasks.test.js` | Tests for the task logic |
| `docs/stories/` | Three small backlog stories to build during the exercises |
| `docs/bugs/` | One known bug |
| `docs/plans/` | Where Claude writes plans during the exercises |

## The exercises

Start Claude Code in this folder (`claude` in a terminal, or open the folder in VS Code and open the Claude panel), then follow the exercises from the workshop. The `solutions` branch holds reference versions of every file the exercises create, for navigators and for anyone who gets stuck:

```bash
git fetch origin solutions
git diff main origin/solutions --stat
```
