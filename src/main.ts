// main.js
import { createRouter } from "./router.js";
import { createStore } from "./store.js";
import { createStorageMiddleware } from "./storageMiddleware.js";
import { createHomePage } from "./pages/homePage.js";
import { createDetailPage } from "./pages/detailPage.js";

interface Task {
  id: string;
  status: string;
  name: string;
  priority: string;
  assignee: string;
  dueDate: string;
  [key: string]: unknown;
}

interface TaskState {
  tasks: Task[];
}

interface AddTaskAction {
  type: "ADD_TASK";
  payload: Task;
}

interface CompleteTaskAction {
  type: "COMPLETE_TASK";
  payload: { id: Task["id"] };
}

interface DeleteTaskAction {
  type: "DELETE_TASK";
  payload: { id: Task["id"] };
}

type TasksAction = AddTaskAction | CompleteTaskAction | DeleteTaskAction;

const STORAGE_KEY = "tasks";
function loadInitialTasks(): Task[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? (JSON.parse(saved) as Task[]) : [];
  } catch (err) {
    console.error("Failed to read tasks from localstorage", err);
    return [];
  }
}

function tasksReducer(state: TaskState, action: unknown): TaskState {
  const typedAction = action as TasksAction;

  switch (typedAction.type) {
    case "ADD_TASK":
      return { ...state, tasks: [...state.tasks, typedAction.payload] };
    case "COMPLETE_TASK":
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === typedAction.payload.id ? { ...t, status: "Completed" } : t,
        ),
      };
    case "DELETE_TASK":
      return {
        ...state,
        tasks: state.tasks.filter((t) => t.id !== typedAction.payload.id),
      };
    default:
      return state;
  }
}

const store = createStore({ tasks: loadInitialTasks() }, tasksReducer, [
  createStorageMiddleware(STORAGE_KEY),
]);
const router = createRouter();
const homePage = createHomePage({ store, router });
const detailPage = createDetailPage({ store, router });

router.register("/home", () => {
  detailPage.hide();
  homePage.render();
  return document.createElement("div");
});

router.register("/detail/:id", (params) => {
  homePage.hide();
  detailPage.render(params as { id: string });
  return document.createElement("div");
});

router.register("*", () => {
  if (window.location.pathname !== "/home") {
    router.navigate("/home", { replace: true });
  }
  return document.createElement("div");
});

router.start();
