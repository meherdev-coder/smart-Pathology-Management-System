
const REPORT_KEY = "smartpath_reports";

let reports = JSON.parse(localStorage.getItem(REPORT_KEY) || "null");

if (!reports) {
    reports = [
        {
            id: "RPT-1001",
            patient: "Rahim Ahmed",
            test: "Complete Blood Count",
            date: "2026-12-20",
            doctor: "Dr. Hasan",
            status: "Completed",
            remarks: "Report completed."
        },
        {
            id: "RPT-1002",
            patient: "Nusrat Jahan",
            test: "Blood Sugar",
            date: "2026-12-21",
            doctor: "Dr. Karim",
            status: "Pending",
            remarks: "Waiting for review."
        },
        {
            id: "RPT-1003",
            patient: "Sadia Islam",
            test: "Lipid Profile",
            date: "2026-12-22",
            doctor: "Dr. Hasan",
            status: "Abnormal",
            remarks: "Requires professional review."
        }
    ];
    saveReports();
}

function saveReports() {
    localStorage.setItem(REPORT_KEY, JSON.stringify(reports));
}

function updateReportStats() {
    document.getElementById("totalReports").textContent = reports.length;
    document.getElementById("completedReports").textContent =
        reports.filter(r => r.status === "Completed").length;
    document.getElementById("pendingReports").textContent =
        reports.filter(r => r.status === "Pending").length;
    document.getElementById("abnormalReports").textContent =
        reports.filter(r => r.status === "Abnormal").length;
}

function renderReports() {
    const search = document.getElementById("reportSearch").value.toLowerCase();
    const filter = document.getElementById("reportFilter").value;

    const filtered = reports.filter(r => {
        const matchesSearch =
            [r.id, r.patient, r.test, r.doctor]
                .some(value => value.toLowerCase().includes(search));

        return matchesSearch && (!filter || r.status === filter);
    });

    const tbody = document.getElementById("reportsTable");

    if (!filtered.length) {
        tbody.innerHTML = `<tr><td colspan="7" class="empty">No reports found.</td></tr>`;
    } else {
        tbody.innerHTML = filtered.map(r => `
            <tr>
                <td>${escapeHTML(r.id)}</td>
                <td>${escapeHTML(r.patient)}</td>
                <td>${escapeHTML(r.test)}</td>
                <td>${escapeHTML(r.date)}</td>
                <td>${escapeHTML(r.doctor)}</td>
                <td><span class="status ${r.status.toLowerCase()}">${escapeHTML(r.status)}</span></td>
                <td class="no-print">
                    <div class="actions">
                        <button class="action-btn" onclick="viewReport('${r.id}')">View</button>
                        <button class="action-btn" onclick="editReport('${r.id}')">Edit</button>
                        <button class="action-btn delete" onclick="deleteReport('${r.id}')">Delete</button>
                    </div>
                </td>
            </tr>
        `).join("");
    }

    updateReportStats();
}

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

function openReportModal() {
    document.getElementById("reportForm").reset();
    document.getElementById("reportEditId").value = "";
    document.getElementById("reportModalTitle").textContent = "Add New Report";
    document.getElementById("reportModal").classList.add("show");
}

function closeReportModal() {
    document.getElementById("reportModal").classList.remove("show");
}

document.getElementById("reportForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const editId = document.getElementById("reportEditId").value;

    const data = {
        id: editId || "RPT-" + Date.now(),
        patient: document.getElementById("reportPatient").value.trim(),
        test: document.getElementById("reportTest").value.trim(),
        date: document.getElementById("reportDate").value,
        doctor: document.getElementById("reportDoctor").value.trim(),
        status: document.getElementById("reportStatus").value,
        remarks: document.getElementById("reportRemarks").value.trim()
    };

    if (editId) {
        reports = reports.map(r => r.id === editId ? data : r);
    } else {
        reports.unshift(data);
    }

    saveReports();
    renderReports();
    closeReportModal();
});

function editReport(id) {
    const r = reports.find(item => item.id === id);
    if (!r) return;

    document.getElementById("reportEditId").value = r.id;
    document.getElementById("reportPatient").value = r.patient;
    document.getElementById("reportTest").value = r.test;
    document.getElementById("reportDate").value = r.date;
    document.getElementById("reportDoctor").value = r.doctor;
    document.getElementById("reportStatus").value = r.status;
    document.getElementById("reportRemarks").value = r.remarks || "";

    document.getElementById("reportModalTitle").textContent = "Edit Report";
    document.getElementById("reportModal").classList.add("show");
}

function deleteReport(id) {
    if (!confirm("Are you sure you want to delete this report?")) return;

    reports = reports.filter(r => r.id !== id);
    saveReports();
    renderReports();
}

function viewReport(id) {
    const r = reports.find(item => item.id === id);
    if (!r) return;

    alert(
        "Report ID: " + r.id +
        "\nPatient: " + r.patient +
        "\nTest: " + r.test +
        "\nDate: " + r.date +
        "\nDoctor: " + r.doctor +
        "\nStatus: " + r.status +
        "\nRemarks: " + (r.remarks || "N/A")
    );
}

function exportReports() {
    const headers = ["Report ID", "Patient", "Test", "Date", "Doctor", "Status", "Remarks"];

    const rows = reports.map(r => [
        r.id, r.patient, r.test, r.date, r.doctor, r.status, r.remarks
    ]);

    const csv = [headers, ...rows]
        .map(row => row.map(value =>
            `"${String(value ?? "").replace(/"/g, '""')}"`
        ).join(","))
        .join("\n");

    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "smartpath-reports.csv";
    link.click();
    URL.revokeObjectURL(link.href);
}

document.getElementById("reportSearch").addEventListener("input", renderReports);
document.getElementById("reportFilter").addEventListener("change", renderReports);

renderReports();
