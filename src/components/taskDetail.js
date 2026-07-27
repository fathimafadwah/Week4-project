import { capitalize, formatDate, getCurrentPath } from "../utils/dom.js";

export function createTaskDetail({ store, router }) {
  const mainContainerEl = document.querySelector(".main-container");
  let currentId = null;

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

  function render({ id }) {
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

    el.querySelector("#back-home").addEventListener("click", () => {
      router.navigate("/home");
    });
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
