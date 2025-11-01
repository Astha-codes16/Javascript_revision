
    const input = document.getElementById("inputField");
    const addBtn = document.getElementById("addBtn");
    const todoList = document.getElementById("todoList");

    addBtn.addEventListener("click", function() {
      const task = input.value.trim();
      if (task === "") return;

      const li = document.createElement("li");
      li.textContent = task;

      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "Delete";
      deleteBtn.className = "deleteBtn";
      deleteBtn.addEventListener("click", () => {
        todoList.removeChild(li);
      });

      li.appendChild(deleteBtn);
      todoList.appendChild(li);
      input.value = "";
    });
