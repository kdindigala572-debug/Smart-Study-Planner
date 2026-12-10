
// Load saved tasks from browser
let tasks = JSON.parse(localStorage.getItem("studyTasks")) || [];

// Add a new task
function addTask() {
    const taskInput = document.getElementById("taskInput");
    const taskDate = document.getElementById("taskDate");

    const taskName = taskInput.value.trim();
    const deadline = taskDate.value;

    if (taskName === "") {
        alert("Please enter a task name!");
        return;
    }

    tasks.push({
        id: Date.now(),
        name: taskName,
        date: deadline || "No deadline",
        completed: false
    });

    saveTasks();

    taskInput.value = "";
    taskDate.value = "";
}

// Save tasks
function saveTasks() {
    localStorage.setItem("studyTasks", JSON.stringify(tasks));
    displayTasks();
    updateDashboard();
}

// Display tasks
function displayTasks() {
    const taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    if (tasks.length === 0) {
        taskList.innerHTML = `
            <tr>
                <td colspan="4" style="text-align:center;color:#999;padding:25px">
                    No tasks yet. Add your first study task!
                </td>
            </tr>
        `;
        return;
    }

    tasks.forEach(task => {
        const row = document.createElement("tr");

        const nameCell = document.createElement("td");
        nameCell.textContent = task.name;

        const dateCell = document.createElement("td");
        dateCell.textContent = task.date === "No deadline"
            ? task.date
            : new Date(task.date + "T00:00:00").toLocaleDateString("en-IN");

        const statusCell = document.createElement("td");
        const status = document.createElement("span");
        status.className = task.completed ? "status completed" : "status";
        status.textContent = task.completed ? "Completed" : "Pending";
        statusCell.appendChild(status);

        const actionCell = document.createElement("td");

        if (!task.completed) {
            const completeButton = document.createElement("button");
            completeButton.className = "action-btn";
            completeButton.style.background = "#e5f8ee";
            completeButton.style.color = "#21a66b";
            completeButton.innerHTML = '<i class="fa-solid fa-check"></i>';
            completeButton.title = "Mark completed";
            completeButton.onclick = () => completeTask(task.id);
            actionCell.appendChild(completeButton);
        }

        const deleteButton = document.createElement("button");
        deleteButton.className = "action-btn";
        deleteButton.style.marginLeft = "7px";
        deleteButton.innerHTML = '<i class="fa-solid fa-trash"></i>';
        deleteButton.title = "Delete task";
        deleteButton.onclick = () => deleteTask(task.id);
        actionCell.appendChild(deleteButton);

        row.append(nameCell, dateCell, statusCell, actionCell);
        taskList.appendChild(row);
    });
}

// Complete task
function completeTask(id) {
    tasks = tasks.map(task =>
        task.id === id ? { ...task, completed: true } : task
    );

    saveTasks();
}

// Delete task
function deleteTask(id) {
    if (confirm("Are you sure you want to delete this task?")) {
        tasks = tasks.filter(task => task.id !== id);
        saveTasks();
    }
}

// Update dashboard statistics
function updateDashboard() {
    const total = tasks.length;
    const completed = tasks.filter(task => task.completed).length;
    const pending = total - completed;
    const progress = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    document.getElementById("totalTasks").textContent = total;
    document.getElementById("completedTasks").textContent = completed;
    document.getElementById("pendingTasks").textContent = pending;
    document.getElementById("progressValue").textContent = progress + "%";

    document.getElementById("circleValue").textContent = progress + "%";
    document.getElementById("progressCompleted").textContent = completed;
    document.getElementById("progressPending").textContent = pending;

    document.getElementById("progressCircle").style.background =
        `conic-gradient(#315efb ${progress}%, #eef1f7 ${progress}%)`;
}

// Weekly study chart
const chartContext = document.getElementById("studyChart");

new Chart(chartContext, {
    type: "bar",
    data: {
        labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        datasets: [{
            label: "Completed Tasks",
            data: [2, 4, 3, 5, 2, 6, 4],
            backgroundColor: "#315efb",
            borderRadius: 7,
            barThickness: 22
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                ticks: {
                    stepSize: 1
                },
                grid: {
                    color: "#f1f3f7"
                }
            },
            x: {
                grid: {
                    display: false
                }
            }
        }
    }
});

// Initialize dashboard
displayTasks();
updateDashboard();
