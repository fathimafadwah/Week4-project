import { createStore } from "./store.js";

describe("State Manager Tests (Real createStore)", () => {
  let store;

  beforeEach(() => {
    const taskReducer = (state, action) => {
      if (action.type === "ADD_TASK") {
        return { ...state, tasks: [...state.tasks, action.task] };
      }
      return state;
    };

    const initialState = { tasks: [], user: { name: "John" } };

    store = createStore(initialState, taskReducer);
  });

  test("dispatch action, assert state changed, subscribers notified", () => {
    let wasNotified = false;

    const unsubscribe = store.subscribe(() => {
      wasNotified = true;
    });

    const freshTask = {
      id: "777",
      title: "Task Manager",
      priority: "high",
      assignedTo: "John",
      dueDate: "2026-12-31",
      status: "Pending",
    };

    store.dispatch({ type: "ADD_TASK", task: freshTask });
    const currentTasks = store.getState().tasks;
    const addedTask = currentTasks.find((t) => t.id === "777");

    expect(addedTask).toBeDefined();
    expect(addedTask.title).toBe("Task Manager");
    expect(wasNotified).toBe(true);

    unsubscribe();
  });

  test("dispatch action with selector, assert only targeted subscribers notified", () => {
    let userSliceNotified = false;

    const unsubscribe = store.subscribe(
      () => {
        userSliceNotified = true;
      },
      (state) => state.user,
    );

    const freshTask = {
      id: "888",
      title: "Isolated Notification Test",
      status: "Pending",
    };

    store.dispatch({ type: "ADD_TASK", task: freshTask });

    expect(userSliceNotified).toBe(false);
    unsubscribe();
  });

  test("unsubscribe cleanly removes functional updates from lifecycle chain", () => {
    let internalTriggerCount = 0;

    const unsubscribe = store.subscribe(() => {
      internalTriggerCount++;
    });

    const standardTask = { id: "101", title: "Active Target" };

    store.dispatch({ type: "ADD_TASK", task: standardTask });
    expect(internalTriggerCount).toBe(1);
    unsubscribe();

    const disconnectedTask = { id: "102", title: "Unsubscribed Target" };

    store.dispatch({ type: "ADD_TASK", task: disconnectedTask });
    expect(internalTriggerCount).toBe(1);
    expect(store.getState().tasks.some((t) => t.id === "102")).toBe(true);
  });
});
