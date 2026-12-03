/*
Student Names: Nazymkhan Moldir, Abdrakhman Aruzhan, Askarbek Yeldos
Student IDs: 240116020, 240116010, 240116059
Course: PED 379 — Web Programming
Section: 03-p
Assignment: Midterm 2 Project
*/

const STORAGE_KEY = "studyflow-tasks";
const DAYS_UNTIL_DUE_SOON = 7;

const taskForm = document.querySelector("#task-form");
const taskList = document.querySelector("#task-list");
const upcomingTaskList = document.querySelector("#upcoming-task-list");
const formMessage = document.querySelector("#form-message");
const quoteStatus = document.querySelector("#quote-status");
const quoteContent = document.querySelector("#quote-content");
const quoteText = document.querySelector("#quote-text");
const quoteAuthor = document.querySelector("#quote-author");
const quoteRetryButton = document.querySelector("#quote-retry");

taskForm.noValidate = true;

let tasks = loadTasks();
let editingTaskId = null;

// Load saved tasks and report invalid or inaccessible browser storage.
function loadTasks() {
  try {
    const savedTasks = localStorage.getItem(STORAGE_KEY);

    if (savedTasks === null) {
      return [];
    }

    const parsedTasks = JSON.parse(savedTasks);
    if (
      !Array.isArray(parsedTasks) ||
      !parsedTasks.every((task) => isValidTask(task))
    ) {
      throw new Error("Saved task data has an unexpected format.");
    }

    return parsedTasks;
  } catch (error) {
    showMessage("Saved tasks could not be loaded. Add a task to start a new list.");
    console.error("StudyFlow could not load tasks:", error);
    return [];
  }
}

function isValidTask(task) {
  return (
    task !== null &&
    typeof task === "object" &&
    typeof task.id === "string" &&
    typeof task.title === "string" &&
    typeof task.course === "string" &&
    typeof task.dueDate === "string" &&
    ["low", "medium", "high"].includes(task.priority) &&
    typeof task.completed === "boolean"
  );
}

// Save the current task list and announce storage errors without hiding them.
function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    return true;
  } catch (error) {
    console.error("StudyFlow could not save tasks:", error);
    showMessage("Your changes are shown, but could not be saved in this browser.");
    return false;
  }
}

function showMessage(message) {
  formMessage.textContent = message;
}

function makeTaskId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function getFormValues(form) {
  const formData = new FormData(form);

  return {
    title: formData.get("title").trim(),
    course: formData.get("course").trim(),
    dueDate: formData.get("dueDate"),
    priority: formData.get("priority"),
  };
}

// Check required task fields and show all errors together.
function validateTaskForm(form, values) {
  const errors = [];
  const fields = {
    title: form.elements.namedItem("title"),
    course: form.elements.namedItem("course"),
    dueDate: form.elements.namedItem("dueDate"),
    priority: form.elements.namedItem("priority"),
  };
  const messages = {
    title: values.title ? "" : "Task title is required.",
    course: values.course ? "" : "Course is required.",
    dueDate: !values.dueDate
      ? "Due date is required."
      : isValidDateValue(values.dueDate)
        ? ""
        : "Enter a valid due date.",
    priority: ["low", "medium", "high"].includes(values.priority)
      ? ""
      : "Please select a priority.",
  };

  Object.entries(fields).forEach(([name, field]) => {
    const message = messages[name];
    field.setAttribute("aria-invalid", String(Boolean(message)));

    if (message) {
      errors.push(message);
    }
  });

  return errors;
}

function isValidDateValue(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const [year, month, day] = value.split("-").map(Number);
  if (year < 1 || month < 1 || month > 12 || day < 1) {
    return false;
  }

  const isLeapYear = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
  const daysInMonth = [
    31,
    isLeapYear ? 29 : 28,
    31,
    30,
    31,
    30,
    31,
    31,
    30,
    31,
    30,
    31,
  ];

  return day <= daysInMonth[month - 1];
}

function formatDueDate(dateValue) {
  const [year, month, day] = dateValue.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function getTodayDateValue() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function isDueSoon(task) {
  const today = getTodayDateValue();
  const dueDate = new Date(`${task.dueDate}T00:00:00`);
  const todayDate = new Date(`${today}T00:00:00`);
  const daysUntilDue = (dueDate - todayDate) / (1000 * 60 * 60 * 24);

  return (
    !task.completed &&
    daysUntilDue >= 0 &&
    daysUntilDue <= DAYS_UNTIL_DUE_SOON
  );
}

function createTaskCard(task) {
  const item = document.createElement("li");
  item.dataset.taskId = task.id;

  if (editingTaskId === task.id) {
    item.append(createEditForm(task));
    return item;
  }

  const title = document.createElement("h3");
  title.textContent = task.title;
  item.append(title);

  const details = document.createElement("p");
  details.textContent = [
    task.course || "No course",
    `Due ${formatDueDate(task.dueDate)}`,
    `${task.priority[0].toUpperCase()}${task.priority.slice(1)} priority`,
    task.completed ? "Completed" : "To do",
  ].join(" · ");
  item.append(details);

  const completeButton = document.createElement("button");
  completeButton.type = "button";
  completeButton.dataset.action = "toggle-complete";
  completeButton.textContent = task.completed ? "Mark as to do" : "Complete";
  item.append(completeButton);

  const editButton = document.createElement("button");
  editButton.type = "button";
  editButton.dataset.action = "edit";
  editButton.textContent = "Edit";
  item.append(editButton);

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.dataset.action = "delete";
  deleteButton.textContent = "Delete";
  item.append(deleteButton);

  return item;
}

function createEditForm(task) {
  const form = document.createElement("form");
  form.className = "edit-task-form";
  form.noValidate = true;

  const fields = [
    { name: "title", label: "Task title", type: "text", value: task.title, required: true, maxLength: 100 },
    { name: "course", label: "Course", type: "text", value: task.course, required: true, maxLength: 60 },
    { name: "dueDate", label: "Due date", type: "date", value: task.dueDate, required: true },
  ];

  fields.forEach((field) => {
    const wrapper = document.createElement("div");
    const inputId = `edit-${field.name}-${task.id}`;
    const label = document.createElement("label");
    const input = document.createElement("input");

    label.htmlFor = inputId;
    label.textContent = field.label;
    input.id = inputId;
    input.name = field.name;
    input.type = field.type;
    input.value = field.value;
    input.required = Boolean(field.required);

    if (field.maxLength) {
      input.maxLength = field.maxLength;
    }

    wrapper.append(label, input);
    form.append(wrapper);
  });

  const priorityWrapper = document.createElement("div");
  const priorityLabel = document.createElement("label");
  const prioritySelect = document.createElement("select");
  const priorityId = `edit-priority-${task.id}`;

  priorityLabel.htmlFor = priorityId;
  priorityLabel.textContent = "Priority";
  prioritySelect.id = priorityId;
  prioritySelect.name = "priority";

  ["low", "medium", "high"].forEach((priority) => {
    const option = document.createElement("option");
    option.value = priority;
    option.textContent = `${priority[0].toUpperCase()}${priority.slice(1)}`;
    option.selected = priority === task.priority;
    prioritySelect.append(option);
  });

  priorityWrapper.append(priorityLabel, prioritySelect);
  form.append(priorityWrapper);

  const saveButton = document.createElement("button");
  saveButton.type = "submit";
  saveButton.textContent = "Save changes";

  const cancelButton = document.createElement("button");
  cancelButton.type = "button";
  cancelButton.dataset.action = "cancel-edit";
  cancelButton.textContent = "Cancel";

  const message = document.createElement("p");
  message.className = "edit-form-message";
  message.setAttribute("role", "status");
  message.setAttribute("aria-live", "polite");

  form.append(saveButton, cancelButton, message);
  return form;
}

// Render both task lists and refresh the dashboard counts and progress bar.
function renderTasks() {
  const sortedTasks = [...tasks].sort((first, second) =>
    first.dueDate.localeCompare(second.dueDate),
  );
  const openTasks = sortedTasks.filter((task) => !task.completed);

  taskList.replaceChildren();
  if (sortedTasks.length === 0) {
    const emptyMessage = document.createElement("li");
    emptyMessage.id = "empty-task-message";
    emptyMessage.textContent = "No tasks yet. Add a task to get started.";
    taskList.append(emptyMessage);
  } else {
    sortedTasks.forEach((task) => taskList.append(createTaskCard(task)));
  }

  upcomingTaskList.replaceChildren();
  if (openTasks.length === 0) {
    const emptyMessage = document.createElement("li");
    emptyMessage.id = "empty-upcoming-message";
    emptyMessage.textContent = "Your upcoming deadlines will appear here.";
    upcomingTaskList.append(emptyMessage);
  } else {
    openTasks.forEach((task) => {
      const item = document.createElement("li");
      const title = document.createElement("strong");
      const details = document.createElement("p");

      title.textContent = task.title;
      details.textContent = `${task.course || "No course"} · Due ${formatDueDate(task.dueDate)}`;

      if (task.dueDate < getTodayDateValue()) {
        details.textContent += " · Overdue";
      }

      item.append(title, details);
      upcomingTaskList.append(item);
    });
  }

  updateDashboard(openTasks);
}

function updateDashboard(openTasks) {
  const completedTasks = tasks.filter((task) => task.completed).length;
  const totalTasks = tasks.length;
  const progressBar = document.querySelector("#progress-bar");
  const progressPercent =
    totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  document.querySelector("#task-count").textContent = openTasks.length;
  document.querySelector("#due-soon-count").textContent =
    openTasks.filter(isDueSoon).length;
  document.querySelector("#completed-count").textContent = completedTasks;
  document.querySelector("#progress-count").textContent = completedTasks;
  progressBar.max = Math.max(totalTasks, 1);
  progressBar.value = completedTasks;
  progressBar.textContent = `${progressPercent}%`;
  progressBar.setAttribute(
    "aria-label",
    `Study progress: ${progressPercent}% of tasks completed`,
  );
}

// Fetch one quote and show loading, quote, empty, or error feedback.
async function loadQuote() {
  quoteStatus.hidden = false;
  quoteStatus.textContent = "Loading a motivational quote...";
  quoteContent.hidden = true;
  quoteRetryButton.disabled = true;

  try {
    const response = await fetch("https://dummyjson.com/quotes/random");
    if (!response.ok) {
      throw new Error(`Quote request failed with status ${response.status}.`);
    }

    const quote = await response.json();
    if (typeof quote.quote !== "string" || quote.quote.trim() === "") {
      quoteStatus.textContent = "No quote is available right now.";
    } else {
      quoteText.textContent = `“${quote.quote}”`;
      quoteAuthor.textContent = quote.author
        ? `— ${quote.author}`
        : "— Unknown author";
      quoteContent.hidden = false;
      quoteStatus.hidden = true;
    }
  } catch (error) {
    quoteStatus.textContent =
      "We couldn't load a quote. Check your connection and try again.";
    console.error("StudyFlow could not load a motivational quote:", error);
  } finally {
    quoteRetryButton.disabled = false;
  }
}

quoteRetryButton.addEventListener("click", loadQuote);

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const values = getFormValues(taskForm);
  const errors = validateTaskForm(taskForm, values);

  if (errors.length > 0) {
    showMessage(`Please fix the following: ${errors.join(" ")}`);
    taskForm.querySelector('[aria-invalid="true"]').focus();
    return;
  }

  tasks.push({
    id: makeTaskId(),
    ...values,
    completed: false,
  });

  const saved = saveTasks();
  renderTasks();
  taskForm.reset();

  if (saved) {
    showMessage("Task added.");
  }
});

taskList.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) {
    return;
  }

  const item = button.closest("li[data-task-id]");
  const task = tasks.find((currentTask) => currentTask.id === item.dataset.taskId);
  if (!task) {
    return;
  }

  switch (button.dataset.action) {
    case "toggle-complete":
      task.completed = !task.completed;
      editingTaskId = null;
      break;
    case "edit":
      editingTaskId = task.id;
      break;
    case "cancel-edit":
      editingTaskId = null;
      break;
    case "delete":
      tasks = tasks.filter((currentTask) => currentTask.id !== task.id);
      editingTaskId = null;
      break;
    default:
      return;
  }

  const saved = button.dataset.action === "edit" || button.dataset.action === "cancel-edit"
    ? true
    : saveTasks();
  renderTasks();

  if (saved && button.dataset.action !== "edit" && button.dataset.action !== "cancel-edit") {
    showMessage(
      button.dataset.action === "delete"
        ? "Task deleted."
        : task.completed
          ? "Task completed."
          : "Task marked as to do.",
    );
  }
});

taskList.addEventListener("submit", (event) => {
  if (!event.target.matches(".edit-task-form")) {
    return;
  }

  event.preventDefault();
  const item = event.target.closest("li[data-task-id]");
  const task = tasks.find((currentTask) => currentTask.id === item.dataset.taskId);
  if (!task) {
    return;
  }

  const values = getFormValues(event.target);
  const errors = validateTaskForm(event.target, values);
  const message = event.target.querySelector(".edit-form-message");

  if (errors.length > 0) {
    message.textContent = `Please fix the following: ${errors.join(" ")}`;
    event.target.querySelector('[aria-invalid="true"]').focus();
    return;
  }

  Object.assign(task, values);
  editingTaskId = null;

  const saved = saveTasks();
  renderTasks();

  if (saved) {
    showMessage("Task updated.");
  }
});

renderTasks();
loadQuote();
