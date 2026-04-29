const STORAGE_KEY = "todo-perfectly-reminder.tasks.v1";

/** @type {{id:string,text:string,completed:boolean}[]} */
let todos = [];
let filter = "all";

const todoText = document.getElementById("todoText");
const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");
const itemsLeft = document.getElementById("itemsLeft");
const clearCompleted = document.getElementById("clearCompleted");
const filterButtons = document.querySelectorAll(".filter-btn");

function saveTodos() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

function loadTodos() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    todos = raw ? JSON.parse(raw) : [];
  } catch {
    todos = [];
  }
}

function addTodo(text) {
  const value = text.trim();
  if (!value) return;
  todos.unshift({
    id: crypto.randomUUID(),
    text: value,
    completed: false,
  });
  saveTodos();
  render();
}

function toggleTodo(id) {
  todos = todos.map((todo) =>
    todo.id === id ? { ...todo, completed: !todo.completed } : todo
  );
  saveTodos();
  render();
}

function deleteTodo(id) {
  todos = todos.filter((todo) => todo.id !== id);
  saveTodos();
  render();
}

function clearCompletedTodos() {
  todos = todos.filter((todo) => !todo.completed);
  saveTodos();
  render();
}

function getVisibleTodos() {
  if (filter === "active") return todos.filter((t) => !t.completed);
  if (filter === "completed") return todos.filter((t) => t.completed);
  return todos;
}

function render() {
  const visible = getVisibleTodos();
  todoList.innerHTML = "";

  for (const todo of visible) {
    const li = document.createElement("li");
    li.className = `todo-item ${todo.completed ? "is-completed" : ""}`;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.completed;
    checkbox.addEventListener("change", () => toggleTodo(todo.id));

    const text = document.createElement("span");
    text.className = "todo-item__text";
    text.textContent = todo.text;

    const del = document.createElement("button");
    del.textContent = "削除";
    del.className = "danger";
    del.addEventListener("click", () => deleteTodo(todo.id));

    li.append(checkbox, text, del);
    todoList.append(li);
  }

  const leftCount = todos.filter((t) => !t.completed).length;
  itemsLeft.textContent = `${leftCount} 件の未完了タスク`;

  filterButtons.forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.filter === filter);
  });
}

addBtn.addEventListener("click", () => {
  addTodo(todoText.value);
  todoText.value = "";
  todoText.focus();
});

todoText.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    addTodo(todoText.value);
    todoText.value = "";
  }
});

clearCompleted.addEventListener("click", clearCompletedTodos);

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filter = btn.dataset.filter;
    render();
  });
});

loadTodos();
render();
