const BASE_URL = "https://hr-onboarding-sia-101-diangca.onrender.com";

// Fetch all data at once
async function loadDashboard() {
    try {
        const [employees, tasks, approvals, workflows, logs] = await Promise.all([
            fetch(`${BASE_URL}/employees`).then(res => res.json()),
            fetch(`${BASE_URL}/tasks`).then(res => res.json()),
            fetch(`${BASE_URL}/approvals`).then(res => res.json()),
            fetch(`${BASE_URL}/workflows`).then(res => res.json()),
            fetch(`${BASE_URL}/logs`).then(res => res.json())
        ]);

        updateStats(employees, tasks, approvals, workflows);
        updateLogs(logs);

    } catch (error) {
        console.error("Error loading dashboard:", error);
    }
}

// =====================
// UPDATE STATS
// =====================
function updateStats(employees, tasks, approvals, workflows) {
    const statValues = document.querySelectorAll(".stat-value");

    if (statValues.length >= 4) {
        statValues[0].textContent = employees.length;
        statValues[1].textContent = tasks.filter(t => t.status === "Pending").length;
        statValues[2].textContent = approvals.filter(a => a.status === "Pending").length;
        statValues[3].textContent = workflows.length;
    }
}

// =====================
// UPDATE ACTIVITY LOGS
// =====================
function updateLogs(logs) {
    const activityList = document.querySelector(".activity-list");
    activityList.innerHTML = "";

    logs.slice(-5).reverse().forEach(log => {
        const item = document.createElement("div");
        item.className = "activity-item";

        item.innerHTML = `
      <div class="activity-time">${formatDate(log.date || new Date())}</div>
      <div class="activity-content">
        <p class="activity-text">${log.action || "No description"}</p>
        <span class="badge badge-blue">Log</span>
      </div>
    `;

        activityList.appendChild(item);
    });
}

// =====================
// FORMAT DATE
// =====================
function formatDate(date) {
    const d = new Date(date);
    return d.toLocaleString();
}

// =====================
// INIT
// =====================
loadDashboard();