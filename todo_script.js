 class TodoItem {
      constructor(title, description = "") {
        this.title = title;
        this.description = description;
        this.completed = false;
      }

      markComplete() {
        this.completed = true;
      }

      markIncomplete() {
        this.completed = false;
      }

      toString() {
        return `${this.title}: ${this.description}`;
      }
    }

    class TodoList {
      constructor() {
        this.tasks = [];
      }

      addTask(title, description = "") {
        const task = new TodoItem(title, description);
        this.tasks.push(task);
        this.displayTasks();
      }

      removeTask(index) {
        this.tasks.splice(index, 1);
        this.displayTasks();
      }

      toggleComplete(index) {
        const task = this.tasks[index];
        task.completed = !task.completed;
        this.displayTasks();
      }

      displayTasks() {
        const taskList = document.getElementById("taskList");
        taskList.innerHTML = "";

        this.tasks.forEach((task, index) => {
          const li = document.createElement("li");
          li.className = task.completed ? "completed" : "";
          li.innerHTML = `
            ${task.toString()}
            <button onclick="todo.toggleComplete(${index})">✅</button>
            <button onclick="todo.removeTask(${index})">🗑️</button>
          `;
          taskList.appendChild(li);
        });
      }
    }

    const todo = new TodoList();

    function addTask() {
      const title = document.getElementById("titleInput").value;
      const desc = document.getElementById("descInput").value;
      if (title.trim() === "") {
        alert("Title is required!");
        return;
      }
      todo.addTask(title, desc);
      document.getElementById("titleInput").value = "";
      document.getElementById("descInput").value = "";
    }