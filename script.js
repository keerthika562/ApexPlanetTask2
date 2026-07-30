// ===============================
// Contact Form Validation
// ===============================

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    let isValid = true;

    // Input Fields
    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const message = document.getElementById("message");

    // Error Fields
    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const messageError = document.getElementById("messageError");

    // Clear Previous Errors
    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";

    // Name Validation
    if (name.value.trim() === "") {
        nameError.textContent = "Full Name is required";
        isValid = false;
    }

    // Email Validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email.value.trim() === "") {
        emailError.textContent = "Email is required";
        isValid = false;
    } else if (!emailPattern.test(email.value.trim())) {
        emailError.textContent = "Enter a valid email address";
        isValid = false;
    }

    // Message Validation
    if (message.value.trim() === "") {
        messageError.textContent = "Message cannot be empty";
        isValid = false;
    }

    // Success
    if (isValid) {
        alert("Form submitted successfully!");
        contactForm.reset();
    }

});

// ===============================
// To-Do List
// ===============================

const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTask");
const taskList = document.getElementById("taskList");

// Load Saved Tasks
window.addEventListener("load", loadTasks);

// Add Task Button
addTaskBtn.addEventListener("click", addTask);

// Press Enter to Add Task
taskInput.addEventListener("keypress", function (e) {

    if (e.key === "Enter") {

        e.preventDefault();

        addTask();
    }

});

// Add Task Function
function addTask() {

    const task = taskInput.value.trim();

    if (task === "") {

        alert("Please enter a task.");

        return;
    }

    createTask(task);

    saveTask(task);

    taskInput.value = "";

}

// Create Task Element
function createTask(taskText) {

    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = taskText;

    const buttonContainer = document.createElement("div");
    buttonContainer.className = "task-buttons";

    // Complete Button
    const completeBtn = document.createElement("button");
    completeBtn.textContent = "✓";
    completeBtn.className = "complete-btn";

    completeBtn.addEventListener("click", function () {

        span.classList.toggle("completed");

    });

    // Delete Button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";

    deleteBtn.addEventListener("click", function () {

        li.remove();

        deleteTask(taskText);

    });

    buttonContainer.appendChild(completeBtn);
    buttonContainer.appendChild(deleteBtn);

    li.appendChild(span);
    li.appendChild(buttonContainer);

    taskList.appendChild(li);

}

// ===============================
// Local Storage
// ===============================

// Save Task
function saveTask(task) {

    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.push(task);

    localStorage.setItem("tasks", JSON.stringify(tasks));

}

// Load Tasks
function loadTasks() {

    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.forEach(function (task) {

        createTask(task);

    });

}

// Delete Task
function deleteTask(taskText) {

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks = tasks.filter(function (task) {

        return task !== taskText;

    });

    localStorage.setItem("tasks", JSON.stringify(tasks));

}