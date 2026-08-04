import { capitalize, formatDate, getCurrentPath } from "@utils/dom.js";

type Task = {
  id: string;
  name: string;
  priority: string;
  assignee: string;
  dueDate: string;
  status: string;
};

type Store = {
  getState: () => { tasks: Task[] };
  subscribe: (listener: () => void, selector: (state: { tasks: Task[] }) => Task[]) => void;
};

type Router = {
  navigate: (path: string) => void;
};

export function createTaskDetail({
  store,
  router,
}: {
  store: Store;
  router: Router;
}) {
  const mainContainerEl = document.querySelector(".main-container");

  if (!mainContainerEl) {
    throw new Error("Main container element not found.");
  }

  let currentId: string | null = null;

  const el = document.createElement("div");
  el.className = "detail-view";
  el.style.display = "none";
  mainContainerEl.appendChild(el);

  function show() {
    el.style.display = "flex";
  }

  function hide() {
    el.style.display = "none";
  }

  function render({ id }: { id: string }) {
    currentId = id;
    show();

    const { tasks } = store.getState();
    const task = tasks.find((t) => t.id === id);

    if (!task) {
      el.innerHTML = `
        <p>Task not found.</p>
        <button id="back-home">Back to tasks</button>
      `;
    } else {
      el.innerHTML = `
      <div class="back-home-container"><button id="back-home">&larr; Back to tasks</button></div>
        <div class="details-container">
          <h2>${task.name}</h2>
          <p><strong>Priority:</strong> ${capitalize(task.priority)}</p>
          <p><strong>Assigned:</strong> ${task.assignee}</p>
          <p><strong>Due:</strong> ${formatDate(task.dueDate)}</p>
          <p><strong>Status:</strong> ${task.status}</p>
        </div>
        
      `;
    }

    const backHomeButton = el.querySelector("#back-home");
    if (backHomeButton) {
      backHomeButton.addEventListener("click", () => {
        router.navigate("/home");
      });
    }
  }

  store.subscribe(
    () => {
      const match = getCurrentPath().match(/^\/detail\/([^/]+)/)
        if(match && match[1]===currentId){
          render({id:currentId})
        }
    },
    (state) => state.tasks,
  );

  return { render, hide };
}
