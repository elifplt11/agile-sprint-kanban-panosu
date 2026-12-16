const STORAGE_KEY = "agile_kanban_tasks_v1";

let tasks = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [
    { id: "t1", title: "Veritabanı ER diyagramını tamamla", assignee: "Elif", priority: "high", points: 5, status: "done" },
    { id: "t2", title: "REST API yetkilendirme katmanını yaz", assignee: "Mert", priority: "high", points: 8, status: "inprogress" },
    { id: "t3", title: "Birim test (Unit Test) senaryolarını hazırla", assignee: "Zeynep", priority: "medium", points: 3, status: "todo" }
];

function saveTasks() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function renderBoard() {
    const statuses = ["todo", "inprogress", "done"];
    statuses.forEach(status => {
        const listEl = document.getElementById(status);
        listEl.innerHTML = "";
        const filtered = tasks.filter(t => t.status === status);
        document.getElementById(`count-${status}`).textContent = filtered.length;

        filtered.forEach(task => {
            const card = document.createElement("div");
            card.className = `task-card ${task.priority}`;
            card.draggable = true;
            card.dataset.id = task.id;

            card.innerHTML = `
                <strong>${task.title}</strong>
                <div class="task-meta">
                    <span>👤 ${task.assignee} • <span class="badge">${task.points} SP</span></span>
                    <button class="delete-btn" onclick="deleteTask('${task.id}')">Sil</button>
                </div>
            `;

            card.addEventListener("dragstart", e => {
                e.dataTransfer.setData("text/plain", task.id);
            });

            listEl.appendChild(card);
        });
    });
}

document.querySelectorAll(".column").forEach(col => {
    col.addEventListener("dragover", e => e.preventDefault());
    col.addEventListener("drop", e => {
        e.preventDefault();
        const taskId = e.dataTransfer.getData("text/plain");
        const newStatus = col.dataset.status;
        const task = tasks.find(t => t.id === taskId);
        if (task) {
            task.status = newStatus;
            saveTasks();
            renderBoard();
        }
    });
});

document.getElementById("taskForm").addEventListener("submit", e => {
    e.preventDefault();
    const newTask = {
        id: "t" + Date.now(),
        title: document.getElementById("taskTitle").value.trim(),
        assignee: document.getElementById("taskAssignee").value.trim(),
        priority: document.getElementById("taskPriority").value,
        points: parseInt(document.getElementById("taskPoints").value, 10) || 1,
        status: "todo"
    };
    tasks.push(newTask);
    saveTasks();
    renderBoard();
    e.target.reset();
});

function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    saveTasks();
    renderBoard();
}

renderBoard();
