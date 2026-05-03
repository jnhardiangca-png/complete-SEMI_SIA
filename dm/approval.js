const API_URL = "https://hr-onboarding-sia-101-diangca.onrender.com/approvals";

const tbody = document.getElementById("approvalsTableBody");

// =========================
// LOAD
// =========================
async function fetchApprovals() {
    const res = await fetch(API_URL);
    const data = await res.json();
    renderApprovals(data);
}

// =========================
// RENDER
// =========================
function renderApprovals(data) {
    tbody.innerHTML = "";

    data.forEach(item => {
                const row = document.createElement("tr");

                row.innerHTML = `
            <td>${item.type ?? "N/A"}</td>
            <td>${item.submittedBy ?? "N/A"}</td>
            <td>${item.description ?? "N/A"}</td>
            <td>${item.date ? formatDate(item.date) : "N/A"}</td>
            <td>
                <span class="badge ${getStatusClass(item.status)}">
                    ${item.status ?? "Pending"}
                </span>
            </td>
            <td>
                ${item.status === "Pending"
                    ? `
                        <button onclick="updateApproval(${item.id}, 'Approved')">Approve</button>
                        <button onclick="updateApproval(${item.id}, 'Rejected')">Reject</button>
                      `
                    : `<button onclick="viewDetails(${item.id})">View</button>`
                }
            </td>
        `;

        tbody.appendChild(row);
    });
}

// =========================
// APPROVE / REJECT
// =========================
async function updateApproval(id, status) {
    await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status })
    });

    fetchApprovals();
}

// =========================
// VIEW DETAILS
// =========================
function viewDetails(id) {
    alert("Viewing approval ID: " + id);
}

// =========================
// HELPERS
// =========================
function getStatusClass(status) {
    if (status === "Approved") return "badge-green";
    if (status === "Rejected") return "badge-red";
    return "badge-yellow";
}

function formatDate(date) {
    if (!date) return "N/A";
    return new Date(date).toLocaleDateString();
}

// =========================
// INIT
// =========================
document.addEventListener("DOMContentLoaded", fetchApprovals);
async function createApproval() {
    const newApproval = {
        type: "Leave Request",
        submittedBy: "Admin",
        description: "Auto created approval",
        date: new Date(),
        status: "Pending"
    };

    await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newApproval)
    });

    fetchApprovals();
}