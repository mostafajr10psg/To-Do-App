const tasksEle = document.querySelector(".tasks");
const deleteAllBtn = document.querySelector(".del-all");
const taskEles = document.getElementsByClassName("task");

function createTasksEles(taskId, taskName) {
  const task = document.querySelector("template").content.cloneNode(true);
  task.querySelector(".task").dataset.taskId = taskId;
  task.querySelector(".task-name").textContent = taskName;
  tasksEle.append(task);
}

function generateId() {
  let nums = "0123456789";
  let myId = "";
  while (myId.length < 10) myId += nums[Math.trunc(Math.random() * nums.length)];
  return myId;
}

function updateTasksListLocalSt() {
  localStorage.tasksListLS = JSON.stringify(tasksList);
}

function ignoreInteractive(taskEle) {
  taskEle.querySelector(".edit").setAttribute("disabled", true);
  taskEle.querySelector(".trash").setAttribute("disabled", true);
}

function returnInteractive(taskEle) {
  taskEle.querySelector(".edit").removeAttribute("disabled");
  taskEle.querySelector(".trash").removeAttribute("disabled");
}

function getTaskEleById(id) {
  return document.querySelector(`.task[data-task-id='${id}']`);
}

let tasksList = [];

if (localStorage.getItem("tasksListLS")) {
  tasksList = JSON.parse(localStorage.tasksListLS);

  for (let i = 0; i < tasksList.length; i++) {
    createTasksEles(tasksList[i].id, tasksList[i].taskName);
    if (tasksList[i].completed) {
      getTaskEleById(tasksList[i].id).classList.add("completed-task");
      ignoreInteractive(getTaskEleById(tasksList[i].id));
    }
  }
}

if (taskEles.length > 0) deleteAllBtn.classList.remove("hidden");

document.forms[0].onsubmit = (e) => {
  e.preventDefault();
  const taskInput = document.querySelector("input[type='text']");
  if (taskInput.value === "" || taskInput.value.startsWith(" ")) return;

  deleteAllBtn.classList.remove("hidden");
  const dateId = generateId();
  createTasksEles(dateId, taskInput.value);
  tasksList.push({ taskName: taskInput.value, id: dateId, completed: false });
  taskInput.value = "";
  taskInput.focus();
  updateTasksListLocalSt();
};

deleteAllBtn.addEventListener("click", (e) => {
  tasksEle.innerHTML = "";
  tasksList = [];
  updateTasksListLocalSt();
  e.target.classList.add("hidden");
});

function handleEditBtn(e) {
  const editBtns = document.querySelectorAll(".edit");
  for (let i = 0; i < editBtns.length; i++) {
    editBtns[i].classList.remove("active");
    editBtns[i].textContent = "Edit";
    document.querySelectorAll(".task-name")[i].removeAttribute("contenteditable");
  }

  const taskName = e.target.closest(".task").querySelector(".task-name");
  e.target.classList.add("active");
  e.target.textContent = "Done";
  taskName.setAttribute("contenteditable", true);
  taskName.focus();
}

function handleDoneBtn(e) {
  const taskName = e.target.closest(".task").querySelector(".task-name");
  for (let task of tasksList) {
    e.target.closest(".task").dataset.taskId === task.id ? (task.taskName = taskName.textContent) : "";
  }
  e.target.textContent = "Edit";
  e.target.classList.remove("active");
  taskName.removeAttribute("contenteditable");
}

tasksEle.addEventListener("pointerup", (e) => {
  if (e.target.closest(".edit")) {
    e.target.classList.contains("active") ? handleDoneBtn(e) : handleEditBtn(e);
  }

  const trashIcon = e.target.closest(".trash");
  if (trashIcon) {
    tasksList = tasksList.filter((task) => task.id !== trashIcon.closest(".task").dataset.taskId);
    trashIcon.closest(".task").remove();
    taskEles.length === 0 ? deleteAllBtn.classList.add("hidden") : "";
  }

  if (e.target.classList.contains("task")) handleCompeltedTask(e.target);
  updateTasksListLocalSt();
});

function handleCompeltedTask(currentTask) {
  for (let task of tasksList) {
    if (currentTask.dataset.taskId === task.id) {
      if (task.completed === false) {
        task.completed = true;
        currentTask.classList.add("completed-task");
        ignoreInteractive(currentTask);
      } else {
        task.completed = false;
        currentTask.classList.remove("completed-task");
        returnInteractive(currentTask);
      }
    }
  }
}
