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

function handleEditTask() {
  const editBtns = document.querySelectorAll(".edit");

  function handleEditBtn(e, taskName) {
    for (let i = 0; i < editBtns.length; i++) {
      document.querySelectorAll(".task-name")[i].removeAttribute("contenteditable");
      editBtns[i].classList.remove("active");
      editBtns[i].textContent = "Edit";
    }

    e.target.textContent = "Done";
    e.target.classList.add("active");
    taskName.setAttribute("contenteditable", true);
    taskName.focus();
  }

  function handleDoneBtn(e, taskName) {
    for (let task of tasksList) {
      e.target.closest(".task").dataset.taskId === task.id ? (task.taskName = taskName.textContent) : "";
    }
    updateTasksListLocalSt();
    e.target.textContent = "Edit";
    e.target.classList.remove("active");
    taskName.removeAttribute("contenteditable");
  }

  editBtns.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const taskName = e.target.closest(".task").querySelector(".task-name");

      if (e.target.classList.contains("active")) handleDoneBtn(e, taskName);
      else handleEditBtn(e, taskName);
    });
  });
}

let tasksList = [];

if (localStorage.getItem("tasksListLS")) {
  tasksList = JSON.parse(localStorage.tasksListLS);

  for (let i = 0; i < tasksList.length; i++) {
    createTasksEles(tasksList[i].id, tasksList[i].taskName);
    if (tasksList[i].completed) {
      document.querySelector(`.task[data-task-id='${tasksList[i].id}']`).classList.add("completed-task");
    }
  }
}

handleEditTask();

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

tasksEle.addEventListener("pointerup", (e) => {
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
      } else {
        task.completed = false;
        currentTask.classList.remove("completed-task");
      }
    }
  }
}
