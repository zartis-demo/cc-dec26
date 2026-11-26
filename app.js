// Focus: the user interface. Uses window.Tasks from src/tasks.js.
(function () {
  const { addTask, toggleDone, removeTask, sortByPriority } = window.Tasks;

  let tasks = [];

  const form = document.getElementById('new-task');
  const titleInput = document.getElementById('title');
  const prioritySelect = document.getElementById('priority');
  const list = document.getElementById('tasks');
  const counter = document.getElementById('counter');
  const error = document.getElementById('error');

  function render() {
    list.innerHTML = '';
    for (const task of sortByPriority(tasks)) {
      const item = document.createElement('li');
      item.className = 'task priority-' + task.priority + (task.done ? ' done' : '');

      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.checked = task.done;
      checkbox.setAttribute('aria-label', 'Mark "' + task.title + '" as done');
      checkbox.addEventListener('change', () => {
        tasks = toggleDone(tasks, task.id);
        render();
      });

      const title = document.createElement('span');
      title.className = 'title';
      title.textContent = task.title;

      const badge = document.createElement('span');
      badge.className = 'badge';
      badge.textContent = task.priority;

      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'remove';
      remove.textContent = 'Delete';
      remove.addEventListener('click', () => {
        tasks = removeTask(tasks, task.id);
        render();
      });

      item.append(checkbox, title, badge, remove);
      list.append(item);
    }
    const open = tasks.filter((task) => !task.done).length;
    counter.textContent = open + ' open of ' + tasks.length;
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    try {
      tasks = addTask(tasks, titleInput.value, prioritySelect.value);
      error.textContent = '';
      titleInput.value = '';
      render();
    } catch (err) {
      error.textContent = err.message;
    }
  });

  // A few sample tasks so the list is not empty on first open.
  tasks = addTask(tasks, 'Prepare the demo environment', 'high');
  tasks = addTask(tasks, 'Review the backlog', 'medium');
  tasks = addTask(tasks, 'Tidy the README', 'low');
  render();
})();
