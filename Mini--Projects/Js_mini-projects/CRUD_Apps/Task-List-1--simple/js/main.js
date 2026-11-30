// ================ Define Constants ================ //
const form = document.querySelector("#task-form");
const taskList = document.querySelector(".collection");
const filter = document.querySelector("#filter");
const clearBtn = document.querySelector(".clear-tasks");
const taskInput = document.querySelector("#task");

// ================ Functions ================ //
loadEventListeners();

function loadEventListeners() {
  // DOM load
  document.addEventListener("DOMContentLoaded", getTasks);
  // Add Task
  form.addEventListener("submit", addTask);
  // Remove Task
  taskList.addEventListener("click", removeTask);
  // Clear Task
  clearBtn.addEventListener("click", clearTasks);
  // Filter tasks events
  filter.addEventListener("keyup", filterTasks);
}

// Add Task
function addTask(e) {
  if (!taskInput.value) {
    alert("Please add Task");
  }

  // Create new li
  const li = document.createElement("li");
  li.classList.add("collection-item");
  li.textContent = taskInput.value;
  // Create new Link
  const link = document.createElement("a");
  link.classList.add("delete-item", "secondary-content");
  link.innerHTML = '<i class="fa fa-remove"></i>';

  // Append thee newly created Elements
  li.appendChild(link);
  taskList.appendChild(li);

  // Store in Ls
  storeTaskInLs(taskInput.value);

  // Clear Input
  taskInput.value = "";

  e.preventDefault();
}

// Remove Task
function removeTask(e) {
  if (e.target.parentElement.classList.contains("delete-item")) {
    if (confirm("Are you sure?")) {
      e.target.parentElement.parentElement.remove();

      // Remove from ls
      removeTaskFromLs(e.target.parentElement.parentElement);
    }
  }
}

// Store Task in Ls
function storeTaskInLs(task) {
  let tasks;
  if (localStorage.getItem("tasks") === null) {
    tasks = [];
  } else {
    tasks = JSON.parse(localStorage.getItem("tasks"));
  }
  tasks.push(task);

  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Remove Task From Ls
function removeTaskFromLs(taskItem) {
  let tasks;
  if (localStorage.getItem("tasks") === null) {
    tasks = [];
  } else {
    tasks = JSON.parse(localStorage.getItem("tasks"));
  }

  tasks.forEach((task, index) => {
    if (taskItem.textContent === task) {
      tasks.splice(index, 1);
    }
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Get Tasks From Ls
function getTasks() {
  let tasks;
  if (localStorage.getItem("tasks") === null) {
    tasks = [];
  } else {
    tasks = JSON.parse(localStorage.getItem("tasks"));
  }

  tasks.forEach((task) => {
    // Create new li
    const li = document.createElement("li");
    li.classList.add("collection-item");
    li.appendChild(document.createTextNode(task));
    // Create new Link
    const link = document.createElement("a");
    link.classList.add("delete-item", "secondary-content");
    link.innerHTML = '<i class="fa fa-remove"></i>';

    // Append thee newly created Elements
    li.appendChild(link);
    taskList.appendChild(li);
  });
}

// Clear Tasks
function clearTasks() {
  // taskList.innerHTML = '';
  // OR
  while (taskList.firstChild) {
    taskList.removeChild(taskList.firstChild);
  }

  // Clear From Ls
  localStorage.clear();
}

// Filter Tasks
function filterTasks(e) {
  const typedText = e.target.value;

  document.querySelectorAll(".collection-item").forEach((task) => {
    const item = task.textContent.toLowerCase();
    if (item.indexOf(typedText) != -1) {
      task.style.display = "block";
    } else {
      task.style.display = "none";
    }
  });
}
