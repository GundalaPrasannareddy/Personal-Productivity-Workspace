let tasks = [];


/* =========================
   TODAY'S DATE
========================= */

function showDate() {

    let today = new Date();

    document.getElementById("todayDate").innerText =
        today.toLocaleDateString("en-IN", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        });
}


/* =========================
   ADD TODAY'S TASK
========================= */

function addTodayTask() {

    let input =
        document.getElementById("todayTask");

    let task =
        input.value.trim();


    if (task === "") {

        alert("Please enter a task");

        return;
    }


    tasks.push(task);

    input.value = "";

    displayTasks();
}


/* =========================
   ADD TASK
========================= */

function addTask() {

    let input =
        document.getElementById("taskInput");

    let task =
        input.value.trim();


    if (task === "") {

        alert("Please enter a task");

        return;
    }


    tasks.push(task);

    input.value = "";

    displayTasks();
}


/* =========================
   DISPLAY TASKS
========================= */

function displayTasks() {

    let todayList =
        document.getElementById(
            "todayTaskList"
        );

    let taskList =
        document.getElementById(
            "taskList"
        );


    todayList.innerHTML = "";

    taskList.innerHTML = "";


    tasks.forEach(function(task, index) {


        /* TODAY'S TASK */

        let todayItem =
            document.createElement("li");

        todayItem.innerHTML =
            "☐ " +
            task +
            "<button class='delete' onclick='deleteTask(" +
            index +
            ")'>Delete</button>";

        todayList.appendChild(todayItem);


        /* MY TASKS */

        let taskItem =
            document.createElement("li");

        taskItem.innerHTML =
            "☐ " +
            task +
            "<button class='delete' onclick='deleteTask(" +
            index +
            ")'>Delete</button>";

        taskList.appendChild(taskItem);

    });


    updateDashboard();
}


/* =========================
   DELETE TASK
========================= */

function deleteTask(index) {

    tasks.splice(index, 1);

    displayTasks();
}


/* =========================
   DASHBOARD
========================= */

function updateDashboard() {

    document.getElementById("total").innerText =
        tasks.length;

    document.getElementById("completed").innerText =
        0;

    document.getElementById("pending").innerText =
        tasks.length;
}


/* =========================
   DARK / LIGHT MODE
========================= */

function toggleTheme() {

    document.body.classList.toggle("dark");


    let button =
        document.getElementById(
            "themeButton"
        );


    if (
        document.body.classList.contains("dark")
    ) {

        button.innerText =
            "☀️ Light Mode";

    } else {

        button.innerText =
            "🌙 Dark Mode";
    }
}


/* =========================
   START
========================= */

showDate();

displayTasks();