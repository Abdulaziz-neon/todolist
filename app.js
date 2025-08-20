const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const stats = document.getElementById("stats");

    let tasks = [];

    function render() {
      taskList.innerHTML = "";
      let checkedCount = 0;

      tasks.forEach((task, index) => {
        let li = document.createElement("li");
        li.className = task.checked ? "checked" : "";

        let span = document.createElement("span");
        span.textContent = task.text;

        let info = document.createElement("small");
        info.textContent = `Qo‘shilgan: ${task.created} | Oxirgi o‘zgarish: ${task.updated}`;

        let checkBtn = document.createElement("button");
        checkBtn.textContent = task.checked ? "Uncheck" : "Check";
        checkBtn.onclick = () => toggleTask(index);

        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "x";
        deleteBtn.style.background = "red";
        deleteBtn.onclick = () => deleteTask(index);

        let box = document.createElement("div");
        box.appendChild(checkBtn);
        box.appendChild(deleteBtn);

        li.appendChild(span);
        li.appendChild(info);
        li.appendChild(box);

        taskList.appendChild(li);

        if (task.checked) checkedCount++;
      });

      stats.textContent = `Umumiy: ${tasks.length} ta | Checked: ${checkedCount} ta | Loading: ${tasks.length - checkedCount}`;
    }

    function addTask() {
      if (taskInput.value.trim() === "") return;
      let now = new Date().toLocaleString();
      tasks.push({
        text: taskInput.value,
        checked: false,
        created: now,
        updated: now
      });
      taskInput.value = "";
      render();
    }

    function toggleTask(index) {
      tasks[index].checked = !tasks[index].checked;
      tasks[index].updated = new Date().toLocaleString();
      render();
    }

    function deleteTask(index) {
      tasks.splice(index, 1);
      render();
    }