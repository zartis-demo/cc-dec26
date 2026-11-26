// Focus: the task logic.
// Plain JavaScript with no dependencies, no DOM and no network calls.
// In the browser it becomes window.Tasks; in Node (tests) it is a CommonJS module.
(function (root) {
  const PRIORITIES = ['high', 'medium', 'low'];

  let nextId = 1;

  function createTask(title, priority = 'medium') {
    const clean = String(title ?? '').trim();
    if (!clean) {
      throw new Error('A task needs a title');
    }
    if (!PRIORITIES.includes(priority)) {
      throw new Error('Unknown priority: ' + priority);
    }
    return { id: nextId++, title: clean, priority, done: false };
  }

  function addTask(tasks, title, priority) {
    return [...tasks, createTask(title, priority)];
  }

  function toggleDone(tasks, id) {
    return tasks.map((task) => (task.id === id ? { ...task, done: !task.done } : task));
  }

  function removeTask(tasks, id) {
    return tasks.filter((task) => task.id !== id);
  }

  function openTasks(tasks) {
    return tasks.filter((task) => !task.done);
  }

  // Shows high, then medium, then low priority tasks.
  function sortByPriority(tasks) {
    return [...tasks].sort((a, b) => a.priority.localeCompare(b.priority));
  }

  const api = { PRIORITIES, createTask, addTask, toggleDone, removeTask, openTasks, sortByPriority };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.Tasks = api;
  }
})(this);
