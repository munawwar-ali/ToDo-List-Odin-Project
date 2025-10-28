import { dialogBoxOpen } from "./dialog";

export function tasksStore() {
  const taskContainerMain = document.getElementById("container");
  const dialogBox = document.getElementById("dialog-box");
  const form = dialogBox.querySelector("form");

  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  renderTasks();

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const status = document.querySelector(
      'input[name="status"]:checked'
    )?.value;
    const title = document.getElementById("title").value.trim();
    const description = document.getElementById("discription").value.trim();
    const date = document.getElementById("date").value.trim();

    if (!title || !description || !date || !status) {
      alert("Before submitting, please enter all values");
      return;
    }

    const formattedDate = new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

    const newTask = {
      id: Date.now(),
      title,
      description,
      date: formattedDate,
      status,
      completed: false,
    };

    tasks.push(newTask);
    localStorage.setItem("tasks", JSON.stringify(tasks));

    renderTasks();
    form.reset();
    dialogBox.close();
  });

  function renderTasks() {
    taskContainerMain.innerHTML = "";

    tasks.forEach((task) => {
      const taskContainer = document.createElement("div");
      taskContainer.classList.add("task-container");

      taskContainer.innerHTML = `
        <h3>${task.title}</h3>
        <p><b>Description:</b> ${task.description}</p>
        <p><b>Due Date:</b> ${task.date}</p>
        <p><b>Priority:</b> ${task.status}</p>
        <div class="taskBtn">
          <button class="completed">${
            task.completed ? "Undo" : "Completed"
          }</button>
          <button class="delete">Delete</button>
        </div>
      `;

      if (task.completed) {
        const elements = taskContainer.querySelectorAll("h3, p, b");
        elements.forEach((el) => {
          el.style.textDecoration = "line-through";
          el.style.opacity = "0.6";
        });
      }

      const deleteBtn = taskContainer.querySelector(".delete");
      deleteBtn.addEventListener("click", () => {
        tasks = tasks.filter((t) => t.id !== task.id);
        localStorage.setItem("tasks", JSON.stringify(tasks));
        renderTasks();
      });

      const completedBtn = taskContainer.querySelector(".completed");
      completedBtn.addEventListener("click", () => {
        task.completed = !task.completed;
        localStorage.setItem("tasks", JSON.stringify(tasks));
        renderTasks();
      });

      taskContainerMain.appendChild(taskContainer);
    });
  }
}
