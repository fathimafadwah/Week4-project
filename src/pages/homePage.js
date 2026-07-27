import { createTaskList } from "../components/taskList.js";
import { createTaskForm } from "../components/taskForm.js";

export function createHomePage({ store, router }) {
  const taskList = createTaskList({ store, router });
  createTaskForm({ store, router });

  function render() {
    taskList.render();
  }

  function hide() {
    taskList.hide();
  }
  return { render, hide };
}
