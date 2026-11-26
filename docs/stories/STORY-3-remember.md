# STORY-3: Remember my tasks

**As** a user,
**I want** my tasks to still be there when I reload the page,
**so that** I do not lose my list.

## Acceptance criteria

1. Tasks are saved in the browser's `localStorage` every time the list changes.
2. On page load, saved tasks are restored instead of the sample tasks.
3. If nothing is saved yet, the three sample tasks are shown as today.
4. If the saved data is missing or corrupt, the page still loads with the sample tasks and shows no error.
5. New tasks never reuse an id that already exists after a reload.
6. Saving and loading are written so they can be tested in Node without a browser.
