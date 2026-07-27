import { capitalize, formatDate, getCurrentPath } from "../utils/dom.js";

export function createTaskList({ store, router }) {
  const totalNumberEl = document.querySelector(".total-number");
  const completedNumberEl = document.querySelector(".completed-number");
  const pendingNumberEl = document.querySelector(".pending-number");
  const noOfTasksEl = document.getElementById("no-of-tasks");
  const tasksBodyEl = document.querySelector(".tasks-body");
  const updatesContainerEl = document.querySelector(".updates-container");
  const openModalEl = document.getElementById("open-modal");
  const tasksContainerEl = document.querySelector(".tasks-container");

  function show() {
    updatesContainerEl.style.display = "";
    openModalEl.style.display = "";
    tasksContainerEl.style.display = "";
  }

  function hide() {
    updatesContainerEl.style.display = "none";
    openModalEl.style.display = "none";
    tasksContainerEl.style.display = "none";
  }

  function createTaskCard(task) {
    const card = document.createElement("div");
    card.className = "task-card";
    card.innerHTML = `
      <div class="card-head">
        <div class="task-title" data-id="${task.id}">${task.name}</div>
        <div class="card-priority ${task.priority}">
          <div class="priority-dot priority-${task.priority}"></div>
          <div class="priority-text ">${capitalize(task.priority)}</div>
        </div>
      </div>
      <div class="card-body">
        <div class="card-body-item">
          <p class="card-item-title">Assigned</p>
          <p class="assigned-name">${task.assignee}</p>
        </div>
        <div class="card-body-item">
          <p class="card-item-title">Due</p>
          <p class="date">${formatDate(task.dueDate)}</p>
        </div>
        <div class="card-body-item">
          <p class="card-item-title">Status</p>
          <p class="status">${task.status}</p>
        </div>
      </div>
      <div class="card-footer">
        <button class="complete-btn" ${task.status === "Completed" ? "disabled" : ""}>
          <img src="/Week4-project/images/tick-btn.svg" alt="tick button" />
          <div class="complete-text">Completed</div>
        </button>
        <button class="dlt-btn">
          <img src="/Week4-project/images/dlt-btn.svg" alt="delete button" />
        </button>
      </div>
    `;

    card.querySelector(".task-title").addEventListener("click", () => {
      router.navigate(`/detail/${task.id}`);
    });

    card.querySelector(".complete-btn").addEventListener("click", () => {
      store.dispatch({ type: "COMPLETE_TASK", payload: { id: task.id } });
    });

    card.querySelector(".dlt-btn").addEventListener("click", () => {
      store.dispatch({ type: "DELETE_TASK", payload: { id: task.id } });
    });

    return card;
  }

  function render() {
    show();
    const { tasks } = store.getState();

    const total = tasks.length;
    const completed = tasks.filter((t) => t.status === "Completed").length;
    const pending = total - completed;

    totalNumberEl.textContent = total;
    completedNumberEl.textContent = completed;
    pendingNumberEl.textContent = pending;
    noOfTasksEl.textContent = total;

    tasksBodyEl.innerHTML = "";
    tasks.forEach((task) => tasksBodyEl.appendChild(createTaskCard(task)));
  }
  store.subscribe(
    () => {
      const path = getCurrentPath();
      const onHome = path === "/home" || path === "/";
      if (onHome) render();
    },
    (state) => state.tasks,
  );

  return { render, hide };
}
