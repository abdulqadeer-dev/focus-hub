const todoList = document.getElementById("todoList");
const addTaskBtn = document.getElementById("addTaskBtn");
const titleInput = document.getElementById("taskTitle");
const descInput = document.getElementById("taskDesc");
const statTotal = document.getElementById("statTotal");
const statPending = document.getElementById("statPending");
const statCompleted = document.getElementById("statCompleted");
const progressBarFill = document.getElementById("progressBarFill");

let tasks = [];

const savedTasks = localStorage.getItem("tasks");

if (savedTasks) {
  tasks = JSON.parse(savedTasks);
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateStats() {
  let total = tasks.length;
  let completed = 0;

  for (let task of tasks) {
    if (task.completed) {
      completed++;
    }
  }

  let pending = total - completed;

  statTotal.textContent = total;
  statPending.textContent = pending;
  statCompleted.textContent = completed;

  if (total == 0) {
    progressBarFill.style.width = "0%";
  } else {
    let percent = (completed / total) * 100;
    progressBarFill.style.width = percent + "%";
  }
}

function displayTasks() {
  todoList.innerHTML = "";

  if (tasks.length == 0) {
    todoList.innerHTML = `
            <div class="card todo-empty">
                No tasks yet. Add your first task.
            </div>
    `;

    updateStats();
    return;
  }

  for (let task of tasks) {
    let card = document.createElement("div");

    if (task.completed) {
      card.className = "card todo-card completed";
    } else {
      card.className = "card todo-card";
    }

    card.innerHTML = `
        <div>
            <div class="todo-card-title">${task.title}</div>
            <div class="todo-card-desc">${task.desc}</div>
            <div class="todo-card-date">${task.date}</div>
        </div>

        <div class="todo-actions">
            <button class="todo-action todo-check"
                onclick="completeTask(${task.id})">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                    <path d="M20 6L9 17l-5-5"></path>
                </svg>
            </button>

            <button class="todo-action todo-cross"
                onclick="incompleteTask(${task.id})">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                    <path d="M18 6L6 18M6 6l12 12"></path>
                </svg>
            </button>

            <button class="todo-action todo-delete"
                onclick="deleteTask(${task.id})">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0-1 14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2L4 6h16z"></path>
                </svg>
            </button>
        </div>
        `;

    todoList.appendChild(card);
  }

  updateStats();
}

addTaskBtn.addEventListener("click", function () {
  let title = titleInput.value.trim();
  let desc = descInput.value.trim();

  if (title == "") {
    alert("Please enter task title.");
    titleInput.focus();
    return;
  }

  let today = new Date();

  let date = today.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  let task = {
    id: Date.now(),
    title: title,
    desc: desc == "" ? "No description." : desc,
    date: date,
    completed: false,
  };

  tasks.push(task);
  saveTasks();
  displayTasks();
  titleInput.value = "";
  descInput.value = "";
});

function completeTask(id) {
  for (let task of tasks) {
    if (task.id == id) {
      task.completed = true;
    }
  }

  saveTasks();
  displayTasks();
}

function incompleteTask(id) {
  for (let task of tasks) {
    if (task.id == id) {
      task.completed = false;
    }
  }

  saveTasks();
  displayTasks();
}

function deleteTask(id) {
  tasks = tasks.filter(function (task) {
    return task.id != id;
  });

  saveTasks();
  displayTasks();
}

displayTasks();
