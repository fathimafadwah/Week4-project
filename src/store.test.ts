import { createStore, Queue } from "./store.js";

interface Task {
  id: string;
  title: string;
  priority?: string;
  assignedTo?: string;
  dueDate?: string;
  status?: string;
}

interface User {
  name: string;
}

interface AppState {
  tasks: Task[];
  user: User;
}

interface AddTaskAction {
  type: "ADD_TASK";
  task: Task;
}

interface Store {
  dispatch(action: any): any;
  getState(): AppState;
  subscribe(
    listener: (state: AppState) => void,
    selector?: (state: AppState) => unknown,
  ): () => void;
}

interface CustomObject {
  id: string;
  payload: Record<string, unknown>;
}

describe("State Manager Tests (Real createStore)", () => {
  let store: Store;

  beforeEach(() => {
    const taskReducer: (state: AppState, action: AddTaskAction) => AppState = (
      state,
      action,
    ) => {
      if (action.type === "ADD_TASK") {
        return { ...state, tasks: [...state.tasks, action.task] };
      }
      return state;
    };

    const initialState: AppState = { tasks: [], user: { name: "John" } };

    store = createStore(initialState, taskReducer) as unknown as Store;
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
    expect(addedTask?.title).toBe("Task Manager");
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

  test("Generic queue<T> correctly handles string,number and object type mutations", () => {
    const stringQueue = new Queue<string>();
    stringQueue.enqueue("some text");
    const stringItem: string | undefined = stringQueue.dequeue();
    expect(stringItem).toBe("some text");
    expect(typeof stringItem).toBe("string");

    const numberQueue = new Queue<number>();
    numberQueue.enqueue(1);
    const numberItem: number | undefined = numberQueue.dequeue();
    expect(numberItem).toBe(1);
    expect(typeof numberItem).toBe("number");

    const objectQueue = new Queue<CustomObject>();
    const mockPayload: CustomObject = { id: "id-1", payload: { active: true } };
    objectQueue.enqueue(mockPayload);

    const objectItem: CustomObject | undefined = objectQueue.dequeue();
    expect(objectItem).toEqual(mockPayload);
    expect(typeof objectItem).toBe("object");
    expect(objectItem?.id).toBe("id-1");
  });
  test("middlewares process actions sequentially and intercept store calls", () => {
    const log: string[] = [];

    const testMiddleware = (storeAPI: any) => (next: any) => (action: any) => {
      log.push("middleware-triggered");
      if (action.type === "TRIGGER_PROXY") {
        return storeAPI.dispatch({
          type: "ADD_TASK",
          task: { id: "99", title: "Proxy Task" },
        });
      }
      return next(action);
    };

    const taskReducer = (state: any, action: any) => {
      if (action.type === "ADD_TASK") {
        return { ...state, tasks: [...state.tasks, action.task] };
      }
      return state;
    };

    const middlewareStore = createStore(
      { tasks: [], user: { name: "John" } },
      taskReducer,
      [testMiddleware],
    );

    middlewareStore.dispatch({ type: "TRIGGER_PROXY" });
    expect(log).toContain("middleware-triggered");
    expect(middlewareStore.getState().tasks[0].title).toBe("Proxy Task");
  });
  test("shallowEqual handles primitives, object key mismatches, and structural deviations", () => {
    const taskReducer = (state: any, action: any) => {
      if (action.type === "UPDATE_USER") {
        return { ...state, user: action.user };
      }
      return state;
    };

    const testStore = createStore(
      { tasks: [], user: { name: "John" } },
      taskReducer,
    );

    let notifyCount = 0;
    testStore.subscribe(
      () => {
        notifyCount++;
      },
      (state) => state.user,
    );

    testStore.dispatch({ type: "UPDATE_USER", user: { name: "John" } });
    expect(notifyCount).toBe(0);
    testStore.dispatch({
      type: "UPDATE_USER",
      user: { name: "John", age: 30 },
    });
    expect(notifyCount).toBe(1);
    testStore.dispatch({
      type: "UPDATE_USER",
      user: { name: "Alex", age: 30 },
    });
    expect(notifyCount).toBe(2);
    testStore.dispatch({ type: "UPDATE_USER", user: null });
    expect(notifyCount).toBe(3);
  });
});
