// main.js
import { createRouter } from "./router.js";
import { createStore } from "./store.js";
import { createStorageMiddleware } from "./storageMiddleware.js";
import { createHomePage } from "./pages/homePage.js";
import { createDetailPage } from "./pages/detailPage.js";

const STORAGE_KEY = "tasks";
function loadInitialTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch (err) {
    console.error("Failed to read tasks from localstorage", err);
    return [];
  }
}

function tasksReducer(state, action) {
  switch (action.type) {
    case "ADD_TASK":
      return { ...state, tasks: [...state.tasks, action.payload] };
    case "COMPLETE_TASK":
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.payload.id ? { ...t, status: "Completed" } : t,
        ),
      };
    case "DELETE_TASK":
      return {
        ...state,
        tasks: state.tasks.filter((t) => t.id !== action.payload.id),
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
});

router.register("/detail/:id", (params) => {
  homePage.hide();
  detailPage.render(params);
});

router.register("*", () => {
  
  if (window.location.pathname !== "/home") {
    router.navigate("/home", { replace: true });
  }
});

router.start();
