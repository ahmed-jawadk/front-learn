const addTask = document.getElementById("add-task");
const taskContainer = document.getElementById("task-container");
const inputTask = document.getElementById("input-task");
addTask.addEventListener("click", function () {
  // First, check if input is empty
  if (inputTask.value === "") {
      // Exit early if no task entered
     return alert("please enter some tasks");
   
    }

  // Create task elements
  let task = document.createElement("div");
  task.classList.add("task");

  let li = document.createElement("li");
  li.innerText = inputTask.value;
  task.appendChild(li);

  let checkButton = document.createElement("button");
  checkButton.innerHTML = `<i class="fa-solid fa-check"></i>`;
  checkButton.classList.add("check");
  task.appendChild(checkButton);

  let deleteButton = document.createElement("button");
  deleteButton.classList.add("deleteTask");
  deleteButton.innerHTML = `<i class="fa-solid fa-trash"></i>`;
  task.appendChild(deleteButton);

  // Append to container
  taskContainer.appendChild(task);

  // Clear input
  inputTask.value = "";

  // Add event listeners
  checkButton.addEventListener("click", function () {
    checkButton.parentElement.style.textDecoration = "line-through";
  });

  deleteButton.addEventListener("click", function (e) {
    e.target.parentElement.parentElement.remove();
  });
});
