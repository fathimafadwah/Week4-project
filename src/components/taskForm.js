import { generateId } from "../utils/dom.js";

export function createTaskForm({ store, router }) {
  const modalEl = document.getElementById("modal");
  const openModalBtn = document.querySelector("#open-modal .add-btn");
  const closeModalBtn = document.getElementById("modal-close");
  const formEl = document.querySelector(".modal-form");
  const addTaskBtn = document.querySelector("#add-task button");

  const taskNameInput = document.getElementById("task-name");
  const priorityInput = document.getElementById("priority");
  const assigneeInput = document.getElementById("assignee");
  const dueDateInput = document.getElementById("due-date");

  const taskNameError = document.getElementById("task-name-error");
  const priorityError = document.getElementById("priority-error");
  const assigneeError = document.getElementById("assignee-error");
  const dueDateError = document.getElementById("due-date-error");

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      close();
    }
  });
   document.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault()
      handleSubmit()
    }
  });
  function clearErrors() {
    [taskNameError, priorityError, assigneeError, dueDateError].forEach(
      (elm) => {
        elm.textContent = "";
      },
    );
  }

  function open() {
    modalEl.style.display = "block";
  }

  function close() {
    modalEl.style.display = "none";
    formEl.reset();
    clearErrors();
  }

  function validate() {
    clearErrors();
    let isValid = true;

    if (!taskNameInput.value.trim()) {
      taskNameError.textContent = "This field is required";
      isValid = false;
    }
    if (!priorityInput.value) {
      priorityError.textContent = "This field is required";
      isValid = false;
    }
    if (!assigneeInput.value.trim()) {
      assigneeError.textContent = "This field is required";
      isValid = false;
    }
    if (!dueDateInput.value) {
      dueDateError.textContent = "This field is required";
      isValid = false;
    }
    return isValid;
  }

  function handleSubmit() {
    if (!validate()) return;

    store.dispatch({
      type: "ADD_TASK",
      payload: {
        id: generateId(),
        name: taskNameInput.value.trim(),
        priority: priorityInput.value,
        assignee: assigneeInput.value.trim(),
        dueDate: dueDateInput.value,
        status: "Pending",
      },
    });

    close();
    router.navigate("/home");
  }

  openModalBtn.addEventListener("click", open);
  closeModalBtn.addEventListener("click", close);
  formEl.addEventListener("submit", (e) => e.preventDefault());
  addTaskBtn.addEventListener("click", handleSubmit);

  return { open, close };
}
