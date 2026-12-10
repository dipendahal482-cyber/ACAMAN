const assignmentForm = document.getElementById("assignmentForm");
const assignmentList = document.getElementById("assignmentList");
const studyPlanForm = document.getElementById("studyPlanForm");
const studyPlanList = document.getElementById("studyPlanList");
const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");

async function loadDashboard() {
    const res = await fetch("/api/assignments");
    if (res.status === 401) {
        window.location.href = "/login";
        return;
    }

    const assignments = await res.json();
    const totalCount = assignments.length;
    const completedCount = assignments.filter((item) => item.done === 1).length;
    const percent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

    progressText.textContent = `${completedCount} / ${totalCount} Completed (${percent}%)`;
    progressFill.style.width = `${percent}%`;

    assignmentList.innerHTML = assignments.map((item) => `
        <li class="${item.done === 1 ? "completed" : ""}">
            <span class="item-text">
                <strong>[${item.subject}]</strong> ${item.title} — Due: ${item.due_date}
            </span>
            <div class="actions">
                <button class="btn small" onclick="toggleAssignment(${item.id})">
                    ${item.done === 1 ? "Undo" : "Done"}
                </button>
                <button class="btn small danger" onclick="deleteAssignment(${item.id})">
                    Delete
                </button>
            </div>
        </li>
    `).join("");

    const plansRes = await fetch("/api/study-plans");
    const plans = await plansRes.json();

    studyPlanList.innerHTML = plans.map((plan) => `
        <li>
            <span class="item-text">
                <strong>[${plan.subject}]</strong> — Study Date: ${plan.study_date}
            </span>
            <div class="actions">
                <button class="btn small danger" onclick="deleteStudyPlan(${plan.id})">
                    Delete
                </button>
            </div>
        </li>
    `).join("");
}

assignmentForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const payload = {
        subject: document.getElementById("subjectInput").value,
        title: document.getElementById("titleInput").value,
        due_date: document.getElementById("dueDateInput").value
    };

    await fetch("/api/assignments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
    });

    assignmentForm.reset();
    loadDashboard();
});

async function toggleAssignment(id) {
    await fetch(`/api/assignments/${id}`, { method: "PATCH" });
    loadDashboard();
}

async function deleteAssignment(id) {
    await fetch(`/api/assignments/${id}`, { method: "DELETE" });
    loadDashboard();
}

studyPlanForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const payload = {
        subject: document.getElementById("planSubjectInput").value,
        study_date: document.getElementById("studyDateInput").value
    };

    await fetch("/api/study-plans", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
    });

    studyPlanForm.reset();
    loadDashboard();
});

async function deleteStudyPlan(id) {
    await fetch(`/api/study-plans/${id}`, { method: "DELETE" });
    loadDashboard();
}

loadDashboard();
