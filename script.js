let taskId = 0;

// Load tasks from localStorage
window.onload = function () {
  loadTasks();
};

// Add task button
document.getElementById("addTaskBtn").addEventListener("click", addTask);

// Dark Mode Toggle
document.getElementById("toggleMode").addEventListener("click", toggleDarkMode);

// Search
document.getElementById("searchTask").addEventListener("keyup", searchTasks);

// Load dark mode preference
if (localStorage.getItem("mode") === "dark") {
  document.body.classList.add("dark");
  document.getElementById("toggleMode").innerText = "☀️ Light Mode";
}

// Add Task Function
function addTask() {
  let title = document.getElementById("taskTitle").value;
  let priority = document.getElementById("taskPriority").value;

  if (title.trim() === "") {
    alert("Please enter task title!");
    return;
  }

  let task = {
    id: Date.now(),
    title: title,
    priority: priority,
    status: "todo"
  };

  saveTask(task);
  renderTask(task);

  document.getElementById("taskTitle").value = "";
}

// Render task
function renderTask(task) {
  let taskDiv = document.createElement("div");
  taskDiv.classList.add("task", task.priority);
  taskDiv.setAttribute("draggable", "true");
  taskDiv.setAttribute("id", task.id);
  taskDiv.ondragstart = drag;

  taskDiv.innerHTML = `
    <span>${task.title}</span>
    <button onclick="deleteTask(${task.id})">X</button>
  `;

  document.getElementById(task.status + "-list").appendChild(taskDiv);
}

// Drag function
function drag(event) {
  event.dataTransfer.setData("text", event.target.id);
}

// Allow Drop
function allowDrop(event) {
  event.preventDefault();
}

// Drop function
function drop(event) {
  event.preventDefault();
  let taskId = event.dataTransfer.getData("text");
  let taskElement = document.getElementById(taskId);

  let newStatus = event.target.closest(".column").id;

  document.getElementById(newStatus + "-list").appendChild(taskElement);

  updateTaskStatus(taskId, newStatus);
}

// Save task in localStorage
function saveTask(task) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load tasks
function loadTasks() {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach(task => renderTask(task));
}

// Delete Task
function deleteTask(id) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks = tasks.filter(task => task.id != id);

  localStorage.setItem("tasks", JSON.stringify(tasks));

  document.getElementById(id).remove();
}

// Update status after dragging
function updateTaskStatus(id, status) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  tasks = tasks.map(task => {
    if (task.id == id) {
      task.status = status;
    }
    return task;
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Dark mode toggle function
function toggleDarkMode() {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    localStorage.setItem("mode", "dark");
    document.getElementById("toggleMode").innerText = "☀️ Light Mode";
  } else {
    localStorage.setItem("mode", "light");
    document.getElementById("toggleMode").innerText = "🌙 Dark Mode";
  }
}

// Search Tasks
function searchTasks() {
  let searchValue = document.getElementById("searchTask").value.toLowerCase();
  let tasks = document.querySelectorAll(".task");

  tasks.forEach(task => {
    let taskText = task.innerText.toLowerCase();
    if (taskText.includes(searchValue)) {
      task.style.display = "flex";
    } else {
      task.style.display = "none";
    }
  });
}
