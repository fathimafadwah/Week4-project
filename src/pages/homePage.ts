import { createTaskList } from "@components/taskList.js";
import { createTaskForm } from "@components/taskForm.js";

type HomePageProps = {
  store: {
    dispatch: (action: { type: string; payload?: unknown }) => void;
    getState: () => unknown;
    subscribe: (listener: () => void) => () => void;
  };
  router: {
    navigate: (path: string) => void;
  };
};

export function createHomePage({ store, router }: HomePageProps) {
  const taskList = createTaskList({ store: store as any, router });
  createTaskForm({ store, router });

  function render() {
    taskList.render();
  }

  function hide() {
    taskList.hide();
  }
  return { render, hide };
}
