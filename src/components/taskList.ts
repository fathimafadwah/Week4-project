import { capitalize, formatDate, getCurrentPath } from "@utils/dom.js";

type Task = {
  id: number;
  name: string;
  priority: string;
  assignee: string;
  dueDate: string;
  status: string;
};

type TaskStore = {
  getState: () => { tasks: Task[] };
  dispatch: (action: { type: string; payload?: { id?: number } }) => void;
  subscribe: (
    listener: () => void,
    selector: (state: { tasks: Task[] }) => Task[],
  ) => void;
};

type Router = {
  navigate: (path: string) => void;
};

export function createTaskList({
  store,
  router,
}: {
  store: TaskStore;
  router: Router;
}) {
  const totalNumberEl = document.querySelector(
    ".total-number",
  ) as HTMLElement | null;
  const completedNumberEl = document.querySelector(
    ".completed-number",
  ) as HTMLElement | null;
  const pendingNumberEl = document.querySelector(
    ".pending-number",
  ) as HTMLElement | null;
  const noOfTasksEl = document.getElementById(
    "no-of-tasks",
  ) as HTMLElement | null;
  const tasksBodyEl = document.querySelector(
    ".tasks-body",
  ) as HTMLElement | null;
  const updatesContainerEl = document.querySelector(
    ".updates-container",
  ) as HTMLElement | null;
  const openModalEl = document.getElementById(
    "open-modal",
  ) as HTMLElement | null;
  const tasksContainerEl = document.querySelector(
    ".tasks-container",
  ) as HTMLElement | null;

  function show() {
    updatesContainerEl?.style.setProperty("display", "");
    openModalEl?.style.setProperty("display", "");
    tasksContainerEl?.style.setProperty("display", "");
  }

  function hide() {
    updatesContainerEl?.style.setProperty("display", "none");
    openModalEl?.style.setProperty("display", "none");
    tasksContainerEl?.style.setProperty("display", "none");
  }

  function createTaskCard(task: Task) {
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

    const taskTitleEl = card.querySelector(".task-title") as HTMLElement | null;
    const completeBtnEl = card.querySelector(
      ".complete-btn",
    ) as HTMLButtonElement | null;
    const deleteBtnEl = card.querySelector(
      ".dlt-btn",
    ) as HTMLButtonElement | null;

    taskTitleEl?.addEventListener("click", () => {
      router.navigate(`/detail/${task.id}`);
    });

    completeBtnEl?.addEventListener("click", () => {
      store.dispatch({ type: "COMPLETE_TASK", payload: { id: task.id } });
    });

    deleteBtnEl?.addEventListener("click", () => {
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

    if (totalNumberEl) totalNumberEl.textContent = String(total);
    if (completedNumberEl) completedNumberEl.textContent = String(completed);
    if (pendingNumberEl) pendingNumberEl.textContent = String(pending);
    if (noOfTasksEl) noOfTasksEl.textContent = String(total);

    if (tasksBodyEl) tasksBodyEl.innerHTML = "";
    tasks.forEach((task) => tasksBodyEl?.appendChild(createTaskCard(task)));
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
