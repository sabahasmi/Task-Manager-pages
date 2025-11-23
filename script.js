let tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
let currentFilter = "all";

const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const emptyState = document.getElementById("empty-state");
const pendingCountSpan = document.getElementById("pending-count");
const totalCountText = document.getElementById("total-count-text");
const clearCompletedBtn = document.getElementById("clear-completed");
// when sounds are removed from HTML
// const addSound = document.getElementById("add-sound");
// const completeSound = document.getElementById("complete-sound");

taskForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = taskInput.value.trim();
  if (!text) return;

  tasks.push({ id: Date.now(), text, completed:false });
  addSound?.play();
  saveAndRender();
  taskInput.value = "";
});

taskList.addEventListener("click", (e) => {
  const id = e.target.closest("li")?.dataset?.id;
  if (!id) return;

  if (e.target.classList.contains("task-checkbox")) {
    const task = tasks.find(t=>t.id==id);
    task.completed = !task.completed;
    completeSound?.play();
    saveAndRender();
  }

  if (e.target.classList.contains("delete-btn")) {
    deleteAnimated(id);
  }
});

function editTask(id) {
  const task = tasks.find(t=>t.id==id);
  const newText = prompt("Edit task:", task.text);
  if (newText && newText.trim()) {
    task.text = newText.trim();
    saveAndRender();
  }
}

function deleteAnimated(id) {
  const element = document.querySelector(`li[data-id="${id}"]`);
  element.classList.add("delete-animate");
  setTimeout(()=>{
    tasks = tasks.filter(t=>t.id!=id);
    saveAndRender();
  },280);
}

clearCompletedBtn.onclick = () => {
  tasks = tasks.filter(t => !t.completed);
  saveAndRender();
};

function saveAndRender() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

function filterTasks(filter) {
  currentFilter = filter;
  document.querySelectorAll(".filter-btn").forEach(btn=>btn.classList.remove("active"));
  event.target.classList.add("active");
  renderTasks();
}

function renderTasks() {
  taskList.innerHTML = "";
  const filtered = tasks.filter(t =>
    currentFilter==="active" ? !t.completed :
    currentFilter==="completed" ? t.completed :
    true
  );

  filtered.forEach(task => {
    const li = document.createElement("li");
    li.className = "task-item";
    li.dataset.id = task.id;

    li.innerHTML = `
      <div class="task-left">
        <input type="checkbox" class="task-checkbox" ${task.completed?"checked":""}>
        <span class="task-text ${task.completed?"completed":""}" ondblclick="editTask('${task.id}')">${task.text}</span>
      </div>
      <div class="task-right">
        <span class="tag">${task.completed?"Done":"Active"}</span>
        <button class="delete-btn">Delete</button>
      </div>
    `;

    taskList.appendChild(li);
  });

  emptyState.style.display = tasks.length===0 ? "block" : "none";
  pendingCountSpan.textContent = tasks.filter(t=>!t.completed).length;
  totalCountText.textContent = `${tasks.length} total tasks`;
}

renderTasks();
