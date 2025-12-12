const taskInput = document.getElementById("taskInput");
const taskAddBtn = document.getElementById("taskAddBtn");
const taskList = document.getElementById("taskList");

function addTask() {
    if (taskInput.value.trim() === "") return;

    const li = document.createElement("li");
    li.textContent = taskInput.value;
    li.addEventListener("click", () => li.remove());

    taskList.appendChild(li);
    taskInput.value = "";
}

taskAddBtn.addEventListener("click", addTask);
