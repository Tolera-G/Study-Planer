// ===== 1. DOM SELECTORS =====
const taskForm = document.querySelector("#task-form");
const titleInput = document.querySelector("#task-title");
const subjectInput = document.querySelector("#task-subject");
const dueInput = document.querySelector("#task-due");
const formError = document.querySelector("#form-error");

const taskList = document.querySelector("#task-list");
const emptyMessage = document.querySelector("#empty-message");
const taskCount = document.querySelector("#task-count");
const filterButtons = document.querySelectorAll(".filter-btn");
// ===== 2. FORM SUBMIT AND VALIDATION =====
taskForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const title = titleInput.value.trim();
  const subject = subjectInput.value.trim();
  const due = dueInput.value;

  if (title === "") {
    formError.textContent = "Please enter a task title.";
    return;
  }

  formError.textContent = "";
  titleInput.value = "";
  subjectInput.value = "";
  dueInput.value = "";

  console.log("New task:", title, subject, due);
});