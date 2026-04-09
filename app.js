"use strict";
let tasks = [];
// Load tasks from localStorage
function loadTasks() {
    const data = localStorage.getItem("tasks");
    if (data) {
        tasks = JSON.parse(data);
    }
}
// Save tasks to localStorage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
// Add new task
function addTask(name, dueDate) {
    const newTask = {
        id: Date.now(),
        name,
        dueDate,
        completed: false,
    };
    tasks.push(newTask);
    saveTasks();
    renderTasks();
}
// Toggle task status
function toggleTask(id) {
    tasks = tasks.map(task => task.id === id ? { ...task, completed: !task.completed } : task);
    saveTasks();
    renderTasks();
}
// Delete task
function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    renderTasks();
}
// Render tasks
function renderTasks() {
    const list = document.getElementById("task-list");
    list.innerHTML = "";
    tasks.forEach(task => {
        const li = document.createElement("li");
        li.innerHTML = `
      <input type="checkbox" ${task.completed ? "checked" : ""} />
      <span style="text-decoration: ${task.completed ? "line-through" : "none"}">
        ${task.name} (Due: ${task.dueDate})
      </span>
      <button>Delete</button>
    `;
        const checkbox = li.querySelector("input");
        const button = li.querySelector("button");
        checkbox.addEventListener("change", () => toggleTask(task.id));
        button.addEventListener("click", () => deleteTask(task.id));
        list.appendChild(li);
    });
}
// Form handling
document.getElementById("task-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const nameInput = document.getElementById("task-name");
    const dateInput = document.getElementById("task-date");
    if (nameInput.value && dateInput.value) {
        addTask(nameInput.value, dateInput.value);
        nameInput.value = "";
        dateInput.value = "";
    }
});
// Initialize app
loadTasks();
renderTasks();
