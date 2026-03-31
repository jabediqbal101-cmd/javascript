const taskInput = document.getElementById("task");
const priorityInput = document.getElementById("priority");
const deadLineInput = document.getElementById("deadline");
const addTaskbutton = document.getElementById("add-task");
const taskList = document.getElementById("task-list");

addTaskbutton.addEventListener("click", () => {

  const task = taskInput.value;
  const priority = priorityInput.value;
  const deadline = deadLineInput.value;

  if (task.trim() === "" || deadline === "") {
    alert("Please enter task and select deadline");
    return;
  }

  const selectedDate = new Date(deadline);
  selectedDate.setHours(0,0,0,0);

  const currentDate = new Date();
  currentDate.setHours(0,0,0,0);

  if (selectedDate <= currentDate) {
    alert("Please select upcoming date");
    return;
  }

  const taskItem = document.createElement("div");
  taskItem.classList.add("task");

  taskItem.innerHTML = `
    <div>
      <p>${task}</p>
      <p>Priority: ${priority}</p>
      <p>Deadline: ${deadline}</p>
    </div>

    <div>
    <button class="mark-done">Mark Done</button>
    <button class="delete-task">Delete</button>
    </div>
  `;

  taskList.appendChild(taskItem);

  taskInput.value = "";
  priorityInput.value = "top";
  deadLineInput.value = "";
});

taskList.addEventListener("click", (e) => {
  if (e.target.classList.contains("mark-done")) {
    const taskItem = e.target.closest(".task");
    taskItem.style.backgroundColor = "#f2f2f2";
    e.target.disabled = true;
  }

   if (e.target.classList.contains("delete-task")) {
    const taskItem = e.target.closest(".task");
    taskItem.remove();
  }
});


   
 