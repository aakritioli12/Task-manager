
let tasks = [];

function addTask() {

    let input = document.getElementById("taskInput");
    let taskName = input.value.trim();

    if (taskName === "") {
        alert("Please enter a task!");
        return;
    }

    let task = {
        id: Date.now(),
        name: taskName,
        completed: false
    };

    tasks.push(task);

    input.value = "";

    displayTasks();
}

function displayTasks() {

    let taskList = document.getElementById("taskList");
    let emptyMessage = document.getElementById("emptyMessage");

    taskList.innerHTML = "";

    tasks.forEach(function(task) {

        let li = document.createElement("li");

        let taskLeft = document.createElement("div");
        taskLeft.className = "task-left";

        let checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        checkbox.addEventListener("change", function() {
            task.completed = checkbox.checked;
            displayTasks();
        });

        let span = document.createElement("span");
        span.textContent = task.name;

        if (task.completed) {
            span.classList.add("completed");
        }

        let deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function() {
            deleteTask(task.id);
        });

        taskLeft.appendChild(checkbox);
        taskLeft.appendChild(span);

        li.appendChild(taskLeft);
        li.appendChild(deleteButton);

        taskList.appendChild(li);

    });

    emptyMessage.style.display =
        tasks.length === 0 ? "block" : "none";

    updateTaskCount();
}

function deleteTask(id) {

    tasks = tasks.filter(function(task) {
        return task.id !== id;
    });

    displayTasks();
}

function updateTaskCount() {

    let total = tasks.length;

    let completed = tasks.filter(function(task) {
        return task.completed;
    }).length;

    let pending = total - completed;

    document.getElementById("totalTasks").textContent = total;

    document.getElementById("completedTasks").textContent = completed;

    document.getElementById("pendingTasks").textContent = pending;
}

document.getElementById("taskInput").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});

displayTasks();
