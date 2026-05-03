const BASE_URL = "https://hr-onboarding-sia-101-diangca.onrender.com";

const workflowsGrid = document.getElementById("workflowsGrid");

const modal = document.getElementById("workflowModal");
const form = document.getElementById("workflowForm");

let editId = null;

// =====================
// OPEN MODAL
// =====================
function openModal(workflow = null) {
    modal.style.display = "block";

    if (workflow) {
        document.getElementById("modalTitle").innerText = "Edit Workflow";

        document.getElementById("title").value = workflow.title;
        document.getElementById("description").value = workflow.description;
        document.getElementById("steps").value = workflow.steps;
        document.getElementById("inProgress").value = workflow.inProgress;
        document.getElementById("status").value = workflow.status;

        editId = workflow.id;
    } else {
        document.getElementById("modalTitle").innerText = "Create Workflow";
        form.reset();
        editId = null;
    }
}

// =====================
// CLOSE MODAL
// =====================
function closeModal() {
    modal.style.display = "none";
    form.reset();
    editId = null;
}

// close outside click
window.onclick = function(e) {
    if (e.target == modal) closeModal();
};

// =====================
// LOAD WORKFLOWS
// =====================
async function loadWorkflows() {
    const res = await fetch(`${BASE_URL}/workflows`);
    const data = await res.json();
    renderWorkflows(data);
}

// =====================
// RENDER
// =====================
function renderWorkflows(workflows) {
    workflowsGrid.innerHTML = "";

    workflows.forEach(wf => {
        const card = document.createElement("div");
        card.className = "workflow-card";

        card.innerHTML = `
            <h3>${wf.title}</h3>
            <p>${wf.description || ""}</p>

            <small>Steps: ${wf.steps} | In Progress: ${wf.inProgress}</small>

            <div>
                <button onclick='handleEdit(${JSON.stringify(wf)})'>Edit</button>
                <button onclick="deleteWorkflow(${wf.id})">Delete</button>
            </div>
        `;

        workflowsGrid.appendChild(card);
    });
}

// =====================
// EDIT
// =====================
function handleEdit(wf) {
    openModal(wf);
}

// =====================
// SUBMIT (CREATE / UPDATE)
// =====================
form.addEventListener("submit", async(e) => {
    e.preventDefault();

    const data = {
        title: document.getElementById("title").value,
        description: document.getElementById("description").value,
        steps: document.getElementById("steps").value,
        inProgress: document.getElementById("inProgress").value,
        status: document.getElementById("status").value
    };

    if (editId) {
        await fetch(`${BASE_URL}/workflows/${editId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });
    } else {
        await fetch(`${BASE_URL}/workflows`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });
    }

    closeModal();
    loadWorkflows();
});

// =====================
// DELETE
// =====================
async function deleteWorkflow(id) {
    await fetch(`${BASE_URL}/workflows/${id}`, {
        method: "DELETE"
    });

    loadWorkflows();
}

// =====================
// INIT
// =====================
loadWorkflows();