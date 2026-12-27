// 1. select html elements
const todoInput = document.querySelector("#todoInput")
const addButton = document.querySelector("#addButton")
const todoList = document.querySelector("#todoList")

let tasks = JSON.parse(localStorage.getItem("tasks")) || []

// add task

function addTask() {
    const taskTitle = todoInput.value.trim();

    if (taskTitle === "") {
        alert("Please enter a task!");
        return;
    }

    const newTask = {
        id: Date.now(),
        title: taskTitle,
        completed: false
    };

    tasks.push(newTask);

    saveTask()
    renderTasks();

    todoInput.value = "";
}

// rendering task


function renderTasks() {
    todoList.innerHTML = "";

    tasks.forEach((task) => {
        const li = document.createElement("li");

        // Task text
        const taskText = document.createElement("span");
        taskText.textContent = task.title;

        // Completed appearance
        if (task.completed) {
            li.classList.add("completed");
        }

        // Complete task
        taskText.addEventListener("click", () => {
            toggleTask(task.id);
        });

        // button container
        const buttonContainer = document.createElement("div")
        buttonContainer.classList.add("button-container")

        

        // Delete button
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.classList.add("delete-button");

        deleteButton.addEventListener("click", () => {
            deleteTask(task.id);
        });

        // Edit button
const editButton = document.createElement("button");
editButton.textContent = "Edit";
editButton.classList.add("edit-button")

editButton.addEventListener("click", () => {
    editTask(task.id);
});

buttonContainer.appendChild(editButton)
        buttonContainer.appendChild(deleteButton)

        li.appendChild(taskText);
li.appendChild(buttonContainer);

        todoList.appendChild(li);
    });
}


function toggleTask(id) {
    tasks = tasks.map((task) => {
        if(task.id === id) {
            return {
                ...task,
                completed: !task.completed
            }
        }

        return task
    })

    saveTask()
    renderTasks()
}

// delete
function deleteTask(id) {
    tasks = tasks.filter((task) => task.id !==id)

    renderTasks()
}

function editTask(id) {
    const task = tasks.find((task) => task.id === id);

    if (!task) return;

    const newTitle = prompt("Edit your task:", task.title);

    if (newTitle === null || newTitle.trim() === "") {
        return;
    }

    tasks = tasks.map((task) => {
        if (task.id === id) {
            return {
                ...task,
                title: newTitle.trim()
            };
        }

        return task;
    });

    saveTask()
    renderTasks();
}

// save to localStorage

function saveTask() {
    localStorage.setItem("tasks", JSON.stringify(tasks))
}

addButton.addEventListener("click", addTask)

// Enter key
todoInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        addTask();
    }
});

renderTasks()