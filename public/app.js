const taskForm = document.getElementById('task-form');
const taskList = document.getElementById('task-list');
const filterTabs = document.querySelectorAll('.filter-tab');
const emptyState = document.getElementById('empty-state');
const pendingCountEl = document.getElementById('pending-count');
const totalBadgeEl = document.getElementById('total-badge');

let currentFilter = 'all';
let allTasks = [];

async function fetchTasks() {
  try {
    const res = await fetch('/api/tasks');
    allTasks = await res.json();
    render();
  } catch (err) {
    console.error('Error fetching tasks:', err);
  }
}

function updateStats() {
  const pendingCount = allTasks.filter(t => !t.completed).length;
  pendingCountEl.textContent = pendingCount;
  totalBadgeEl.textContent = `${allTasks.length} ${allTasks.length === 1 ? 'task' : 'tasks'}`;
}

function render() {
  updateStats();
  taskList.innerHTML = '';

  const filteredTasks = allTasks.filter(task => {
    if (currentFilter === 'pending') return !task.completed;
    if (currentFilter === 'completed') return task.completed;
    return true;
  });

  if (filteredTasks.length === 0) {
    emptyState.classList.remove('hidden');
  } else {
    emptyState.classList.add('hidden');
  }

  filteredTasks.forEach(task => {
    const li = document.createElement('li');
    li.className = `task-item ${task.completed ? 'completed' : ''}`;

    li.innerHTML = `
      <div class="task-left">
        <label class="custom-checkbox">
          <input 
            type="checkbox" 
            ${task.completed ? 'checked' : ''} 
            onchange="toggleTask(${task.id}, ${task.completed})"
          />
          <span class="checkmark"></span>
        </label>
        <div class="task-content">
          <div class="task-header">
            <span class="task-title">${escapeHtml(task.title)}</span>
            <span class="badge badge-${escapeHtml(task.priority || 'Medium')}">${escapeHtml(task.priority || 'Medium')}</span>
          </div>
          ${
            task.description
              ? `<p class="task-desc">${escapeHtml(task.description)}</p>`
              : ''
          }
        </div>
      </div>
      <button class="btn-delete" title="Delete Task" onclick="deleteTask(${task.id})">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="3 6 5 6 21 6"></polyline>
          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
          <line x1="10" y1="11" x2="10" y2="17"></line>
          <line x1="14" y1="11" x2="14" y2="17"></line>
        </svg>
      </button>
    `;
    taskList.appendChild(li);
  });
}

function escapeHtml(string) {
  if (!string) return '';
  return String(string)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

taskForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const titleInput = document.getElementById('task-title');
  const descInput = document.getElementById('task-desc');
  const prioritySelect = document.getElementById('task-priority');

  const title = titleInput.value.trim();
  const description = descInput.value.trim();
  const priority = prioritySelect.value;

  if (!title) return;

  try {
    const res = await fetch('/api/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, description, priority })
    });
    if (res.ok) {
      taskForm.reset();
      prioritySelect.value = 'Medium';
      await fetchTasks();
    }
  } catch (err) {
    console.error('Error adding task:', err);
  }
});

async function toggleTask(id, currentStatus) {
  try {
    const res = await fetch(`/api/tasks/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ completed: !currentStatus })
    });
    if (res.ok) {
      await fetchTasks();
    }
  } catch (err) {
    console.error('Error toggling task:', err);
  }
}

async function deleteTask(id) {
  try {
    const res = await fetch(`/api/tasks/${id}`, { method: 'DELETE' });
    if (res.ok) {
      await fetchTasks();
    }
  } catch (err) {
    console.error('Error deleting task:', err);
  }
}

filterTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    filterTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    currentFilter = tab.dataset.filter;
    render();
  });
});

fetchTasks();
