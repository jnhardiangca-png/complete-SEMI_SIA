const API_URL = "https://hr-onboarding-sia-101-diangca.onrender.com/tasks";

let editId = null;

// =====================
// MODAL
// =====================
const modal = document.getElementById("taskModal");
const form = document.getElementById("taskForm");

function openModal(task = null) {
    modal.style.display = "flex";

    if (task) {
        document.getElementById("taskModalTitle").innerText = "Edit Task";

        document.getElementById("title").value = task.title || "";
        document.getElementById("description").value = task.description || "";
        document.getElementById("assignedTo").value = task.assignedTo || "";
        document.getElementById("dueDate").value = task.dueDate || "";
        document.getElementById("priority").value = task.priority || "Normal";
        document.getElementById("status").value = task.status || "Pending";

        editId = task.id;
    } else {
        document.getElementById("taskModalTitle").innerText = "Create Task";
        form.reset();
        editId = null;
    }
}

function closeModal() {
    modal.style.display = "none";
    form.reset();
    editId = null;
}

window.onclick = (e) => {
    if (e.target === modal) closeModal();
};

// =====================
// LOAD TASKS
// =====================
async function fetchTasks() {
    const res = await fetch(API_URL);
    const tasks = await res.json();
    renderTasks(tasks);
}

// =====================
// RENDER
// =====================
function renderTasks(tasks) {
    const container = document.querySelector(".tasks-list");
    container.innerHTML = "";

    tasks.forEach(task => {
        const div = document.createElement("div");

        div.className = "task-item";

        div.innerHTML = `
            <div>
                <h3>${task.title}</h3>
                <p>${task.description || ""}</p>
                <small>${task.assignedTo || ""} | ${task.dueDate || ""}</small>
            </div>

            <div>
                <button onclick='editTask(${JSON.stringify(task)})'>Edit</button>
                <button onclick="deleteTask(${task.id})">Delete</button>
            </div>
        `;

        container.appendChild(div);
    });
}

// =====================
// EDIT
// =====================
function editTask(task) {
    openModal(task);
}

// =====================
// SAVE (CREATE / UPDATE)
// =====================
form.addEventListener("submit", async(e) => {
    e.preventDefault();

    const data = {
        title: document.getElementById("title").value,
        description: document.getElementById("description").value,
        assignedTo: document.getElementById("assignedTo").value,
        dueDate: document.getElementById("dueDate").value,
        priority: document.getElementById("priority").value,
        status: document.getElementById("status").value
    };

    if (editId) {
        await fetch(`${API_URL}/${editId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });
    } else {
        await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });
    }

    closeModal();
    fetchTasks();
});

// =====================
// DELETE
// =====================
async function deleteTask(id) {
    await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });

    fetchTasks();
}

// =====================
// INIT
// =====================
document.addEventListener("DOMContentLoaded", fetchTasks);