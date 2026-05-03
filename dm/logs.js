const API_URL = "https://hr-onboarding-sia-101-diangca.onrender.com/logs";

/* =========================
   FETCH LOGS FROM BACKEND
========================= */
async function fetchLogs() {
    try {
        const res = await fetch(API_URL);

        if (!res.ok) {
            throw new Error("Failed to fetch logs");
        }

        const logs = await res.json();
        renderLogs(logs);

    } catch (error) {
        console.error("Error fetching logs:", error);
    }
}

/* =========================
   RENDER TABLE
========================= */
function renderLogs(data) {
    const tbody = document.querySelector(".logs-table tbody");
    tbody.innerHTML = "";

    if (!data || data.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="6" style="text-align:center; color:#777;">
                    No activity logs found
                </td>
            </tr>
        `;
        return;
    }

    data.forEach(log => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${formatTimestamp(log.timestamp)}</td>
            <td>${log.user || "System"}</td>
            <td>${log.action || ""}</td>
            <td>${log.resource || ""}</td>
            <td>${log.details || ""}</td>
            <td>
                <span class="badge ${getStatusBadge(log.status)}">
                    ${log.status || "Success"}
                </span>
            </td>
        `;

        tbody.appendChild(row);
    });
}

/* =========================
   STATUS BADGE COLOR
========================= */
function getStatusBadge(status) {
    switch (status) {
        case "Error":
        case "Failed":
            return "badge-red";
        case "Pending":
            return "badge-blue";
        default:
            return "badge-green";
    }
}

/* =========================
   FORMAT DATE/TIME
========================= */
function formatTimestamp(timestamp) {
    if (!timestamp) return "N/A";
    return new Date(timestamp).toLocaleString();
}

/* =========================
   AUTO LOAD
========================= */
document.addEventListener("DOMContentLoaded", fetchLogs);