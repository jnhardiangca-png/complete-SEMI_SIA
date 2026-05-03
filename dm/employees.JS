const BASE_URL = "https://hr-onboarding-sia-101-diangca.onrender.com";

const tableBody = document.getElementById("employeeTableBody");
const paginationInfo = document.getElementById("paginationInfo");

// =====================
// LOAD EMPLOYEES
// =====================
async function loadEmployees() {
    try {
        const res = await fetch(`${BASE_URL}/employees`);
        const employees = await res.json();

        renderEmployees(employees);
        updatePagination(employees);

    } catch (error) {
        console.error("Error fetching employees:", error);
    }
}

// =====================
// RENDER TABLE
// =====================
function renderEmployees(employees) {
    tableBody.innerHTML = "";

    if (employees.length === 0) {
        tableBody.innerHTML = `
      <tr>
        <td colspan="6" style="text-align:center;">No employees found</td>
      </tr>
    `;
        return;
    }

    employees.forEach(emp => {
        const row = document.createElement("tr");

        row.innerHTML = `
      <td>
        <div class="employee-name">
          <div class="avatar-small">${getInitial(emp.name)}</div>
          <span>${emp.name || "N/A"}</span>
        </div>
      </td>
      <td>${emp.position || "N/A"}</td>
      <td>${emp.department || "N/A"}</td>
      <td>${emp.email || "N/A"}</td>
      <td>
        <span class="badge ${getStatusClass(emp.status)}">
          ${emp.status || "Active"}
        </span>
      </td>
      <td>
        <div class="action-buttons">
          <button class="btn-small" onclick="editEmployee(${emp.id})">Edit</button>
          <button class="btn-small btn-danger" onclick="deleteEmployee(${emp.id})">Delete</button>
        </div>
      </td>
    `;

        tableBody.appendChild(row);
    });
}

// =====================
// DELETE EMPLOYEE
// =====================
async function deleteEmployee(id) {
    if (!confirm("Are you sure you want to delete this employee?")) return;

    try {
        await fetch(`${BASE_URL}/employees/${id}`, {
            method: "DELETE"
        });

        loadEmployees(); // refresh
    } catch (error) {
        console.error("Delete failed:", error);
    }
}

// =====================
// EDIT (BASIC PLACEHOLDER)
// =====================
function editEmployee(id) {
    alert("Edit feature not implemented yet (ID: " + id + ")");
}

// =====================
// HELPERS
// =====================
function getInitial(name) {
    return name ? name.charAt(0).toUpperCase() : "?";
}

function getStatusClass(status) {
    if (!status) return "badge-green";

    status = status.toLowerCase();

    if (status === "active") return "badge-green";
    if (status === "pending") return "badge-yellow";
    if (status === "inactive") return "badge-red";

    return "badge-green";
}

// =====================
// PAGINATION INFO
// =====================
function updatePagination(employees) {
    paginationInfo.textContent = `Total: ${employees.length} employees`;
}

// =====================
// INIT
// =====================
loadEmployees();
document.addEventListener("DOMContentLoaded", () => {

    const BASE_URL = "https://hr-onboarding-sia-101-diangca.onrender.com";

    const tableBody = document.getElementById("employeeTableBody");
    const paginationInfo = document.getElementById("paginationInfo");

    const modal = document.getElementById("employeeModal");
    const form = document.getElementById("employeeForm");

    // OPEN MODAL
    window.openModal = function() {
        modal.style.display = "block";
    };

    // CLOSE MODAL
    window.closeModal = function() {
        modal.style.display = "none";
        form.reset();
    };

    // CLOSE OUTSIDE CLICK
    window.onclick = function(event) {
        if (event.target == modal) {
            closeModal();
        }
    };

    // LOAD EMPLOYEES
    async function loadEmployees() {
        try {
            const res = await fetch(`${BASE_URL}/employees`);
            const employees = await res.json();

            renderEmployees(employees);
            updatePagination(employees);

        } catch (error) {
            console.error(error);
        }
    }

    function renderEmployees(employees) {
        tableBody.innerHTML = "";

        if (employees.length === 0) {
            tableBody.innerHTML = `<tr><td colspan="6">No employees</td></tr>`;
            return;
        }

        employees.forEach(emp => {
            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${emp.name}</td>
                <td>${emp.position}</td>
                <td>${emp.department}</td>
                <td>${emp.email}</td>
                <td>${emp.status}</td>
                <td>
                    <button onclick="deleteEmployee(${emp.id})">Delete</button>
                </td>
            `;

            tableBody.appendChild(row);
        });
    }

    // ADD EMPLOYEE
    form.addEventListener("submit", async(e) => {
        e.preventDefault();

        const employeeData = {
            name: document.getElementById("name").value,
            position: document.getElementById("position").value,
            department: document.getElementById("department").value,
            email: document.getElementById("email").value,
            status: document.getElementById("status").value
        };

        await fetch(`${BASE_URL}/employees`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(employeeData)
        });

        closeModal();
        loadEmployees();
    });

    // DELETE
    window.deleteEmployee = async function(id) {
        await fetch(`${BASE_URL}/employees/${id}`, {
            method: "DELETE"
        });

        loadEmployees();
    };

    loadEmployees();
});