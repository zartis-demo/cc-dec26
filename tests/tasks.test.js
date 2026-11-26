// Run with: npm test   (uses Node's built-in test runner; nothing to install)
const test = require('node:test');
const assert = require('node:assert/strict');
const { createTask, addTask, toggleDone, removeTask, openTasks } = require('../src/tasks.js');

test('createTask trims the title and defaults to medium priority', () => {
  const task = createTask('  Write the plan  ');
  assert.equal(task.title, 'Write the plan');
  assert.equal(task.priority, 'medium');
  assert.equal(task.done, false);
});

test('createTask rejects an empty title', () => {
  assert.throws(() => createTask('   '), /needs a title/);
});

test('createTask rejects an unknown priority', () => {
  assert.throws(() => createTask('Ship it', 'urgent'), /Unknown priority/);
});

test('addTask returns a new list and leaves the old one unchanged', () => {
  const before = [];
  const after = addTask(before, 'First task', 'high');
  assert.equal(before.length, 0);
  assert.equal(after.length, 1);
  assert.equal(after[0].priority, 'high');
});

test('toggleDone flips only the matching task', () => {
  const tasks = addTask(addTask([], 'One'), 'Two');
  const toggled = toggleDone(tasks, tasks[0].id);
  assert.equal(toggled[0].done, true);
  assert.equal(toggled[1].done, false);
});

test('removeTask removes only the matching task', () => {
  const tasks = addTask(addTask([], 'Keep'), 'Remove');
  const left = removeTask(tasks, tasks[1].id);
  assert.deepEqual(left.map((t) => t.title), ['Keep']);
});

test('openTasks hides finished tasks', () => {
  const tasks = addTask(addTask([], 'Open'), 'Finished');
  const result = openTasks(toggleDone(tasks, tasks[1].id));
  assert.deepEqual(result.map((t) => t.title), ['Open']);
});
