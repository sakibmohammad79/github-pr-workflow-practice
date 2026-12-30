const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskPriority = document.getElementById("task-priority");
const taskList = document.getElementById("task-list");
const taskCount = document.getElementById("task-count");

let tasks = [];

function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task) => {
    const li = document.createElement("li");

    // Task title
    const span = document.createElement("span");
    span.textContent = task.title;

    if (task.completed) {
      span.classList.add("completed");
    }

    // Toggle task completion
    span.addEventListener("click", () => {
      task.completed = !task.completed;
      renderTasks();
    });

    // Task priority badge
    const priorityBadge = document.createElement("small");

    priorityBadge.textContent = `Priority: ${task.priority}`;

    priorityBadge.classList.add("priority", `priority-${task.priority}`);

    // Delete button
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";

    deleteButton.addEventListener("click", () => {
      tasks = tasks.filter((item) => item.id !== task.id);
      renderTasks();
    });

    li.append(span, priorityBadge, deleteButton);

    taskList.appendChild(li);
  });

  const completedCount = tasks.filter((task) => task.completed).length;

  taskCount.textContent = `Total tasks: ${tasks.length} | Completed: ${completedCount}`;
}

// Add new task
taskForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = taskInput.value.trim();

  if (!title) return;

  const newTask = {
    id: Date.now(),
    title,
    priority: taskPriority.value,
    completed: false,
  };

  tasks.push(newTask);

  taskInput.value = "";
  taskPriority.value = "medium";

  renderTasks();
});
