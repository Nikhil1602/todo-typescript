interface Task {
    id: number;
    name: string;
    dueDate: string;
    completed: boolean;
}

let tasks: Task[] = [];

// Load tasks from localStorage
function loadTasks(): void {
    const data = localStorage.getItem("tasks");
    if (data) {
        tasks = JSON.parse(data);
    }
}

// Save tasks to localStorage
function saveTasks(): void {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Add new task
function addTask(name: string, dueDate: string): void {
    const newTask: Task = {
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
function toggleTask(id: number): void {
    tasks = tasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
    );
    saveTasks();
    renderTasks();
}

// Delete task
function deleteTask(id: number): void {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    renderTasks();
}

// Render tasks
function renderTasks(): void {
    const list = document.getElementById("task-list") as HTMLUListElement;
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

        const checkbox = li.querySelector("input")!;
        const button = li.querySelector("button")!;

        checkbox.addEventListener("change", () => toggleTask(task.id));
        button.addEventListener("click", () => deleteTask(task.id));

        list.appendChild(li);
    });
}

// Form handling
document.getElementById("task-form")!.addEventListener("submit", (e) => {
    e.preventDefault();

    const nameInput = document.getElementById("task-name") as HTMLInputElement;
    const dateInput = document.getElementById("task-date") as HTMLInputElement;

    if (nameInput.value && dateInput.value) {
        addTask(nameInput.value, dateInput.value);
        nameInput.value = "";
        dateInput.value = "";
    }
});

// Initialize app
loadTasks();
renderTasks();