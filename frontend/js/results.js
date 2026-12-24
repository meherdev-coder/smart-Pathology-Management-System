
const RESULT_KEY = "smartpath_test_results";

let results = JSON.parse(localStorage.getItem(RESULT_KEY) || "null");

if (!results) {
    results = [
        {
            id: "RES-1001",
            patient: "Rahim Ahmed",
            test: "Blood Glucose",
            value: "92",
            unit: "mg/dL",
            range: "Lab reference range",
            status: "Normal",
            remarks: "Demo record"
        },
        {
            id: "RES-1002",
            patient: "Nusrat Jahan",
            test: "Hemoglobin",
            value: "Pending",
            unit: "g/dL",
            range: "Lab reference range",
            status: "Pending",
            remarks: "Awaiting result"
        },
        {
            id: "RES-1003",
            patient: "Sadia Islam",
            test: "Cholesterol",
            value: "Review required",
            unit: "mg/dL",
            range: "Lab reference range",
            status: "Abnormal",
            remarks: "Demo record; requires professional review"
        }
    ];

    saveResults();
}

function saveResults() {
    localStorage.setItem(RESULT_KEY, JSON.stringify(results));
}

function escapeResult(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

function updateResultStats() {
    document.getElementById("totalResults").textContent = results.length;
    document.getElementById("normalResults").textContent =
        results.filter(r => r.status === "Normal").length;
    document.getElementById("abnormalResults").textContent =
        results.filter(r => r.status === "Abnormal").length;
    document.getElementById("pendingResults").textContent =
        results.filter(r => r.status === "Pending").length;
}

function renderResults() {
    const search = document.getElementById("resultSearch").value.toLowerCase();
    const filter = document.getElementById("resultFilter").value;

    const filtered = results.filter(r => {
        const matchesSearch =
            [r.id, r.patient, r.test, r.value]
                .some(value => String(value).toLowerCase().includes(search));

        return matchesSearch && (!filter || r.status === filter);
    });

    const tbody = document.getElementById("resultsTable");

    if (!filtered.length) {
        tbody.innerHTML = `<tr><td colspan="8" class="empty">No results found.</td></tr>`;
    } else {
        tbody.innerHTML = filtered.map(r => `
            <tr>
                <td>${escapeResult(r.id)}</td>
                <td>${escapeResult(r.patient)}</td>
                <td>${escapeResult(r.test)}</td>
                <td>${escapeResult(r.value)}</td>
                <td>${escapeResult(r.unit)}</td>
                <td>${escapeResult(r.range)}</td>
                <td><span class="status ${r.status.toLowerCase()}">${escapeResult(r.status)}</span></td>
                <td class="no-print">
                    <div class="actions">
                        <button class="action-btn" onclick="viewResult('${r.id}')">View</button>
                        <button class="action-btn" onclick="editResult('${r.id}')">Edit</button>
                        <button class="action-btn delete" onclick="deleteResult('${r.id}')">Delete</button>
                    </div>
                </td>
            </tr>
        `).join("");
    }

    updateResultStats();
}

function openResultModal() {
    document.getElementById("resultForm").reset();
    document.getElementById("resultEditId").value = "";
    document.getElementById("resultModalTitle").textContent = "Add Test Result";
    document.getElementById("resultModal").classList.add("show");
}

function closeResultModal() {
    document.getElementById("resultModal").classList.remove("show");
}

document.getElementById("resultForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const editId = document.getElementById("resultEditId").value;

    const data = {
        id: editId || "RES-" + Date.now(),
        patient: document.getElementById("resultPatient").value.trim(),
        test: document.getElementById("resultTest").value.trim(),
        value: document.getElementById("resultValue").value.trim(),
        unit: document.getElementById("resultUnit").value.trim(),
        range: document.getElementById("resultRange").value.trim(),
        status: document.getElementById("resultStatus").value,
        remarks: document.getElementById("resultRemarks").value.trim()
    };

    if (editId) {
        results = results.map(r => r.id === editId ? data : r);
    } else {
        results.unshift(data);
    }

    saveResults();
    renderResults();
    closeResultModal();
});

function editResult(id) {
    const r = results.find(item => item.id === id);
    if (!r) return;

    document.getElementById("resultEditId").value = r.id;
    document.getElementById("resultPatient").value = r.patient;
    document.getElementById("resultTest").value = r.test;
    document.getElementById("resultValue").value = r.value;
    document.getElementById("resultUnit").value = r.unit;
    document.getElementById("resultRange").value = r.range;
    document.getElementById("resultStatus").value = r.status;
    document.getElementById("resultRemarks").value = r.remarks || "";

    document.getElementById("resultModalTitle").textContent = "Edit Test Result";
    document.getElementById("resultModal").classList.add("show");
}

function deleteResult(id) {
    if (!confirm("Delete this test result?")) return;

    results = results.filter(r => r.id !== id);
    saveResults();
    renderResults();
}

function viewResult(id) {
    const r = results.find(item => item.id === id);
    if (!r) return;

    alert(
        "Result ID: " + r.id +
        "\nPatient: " + r.patient +
        "\nTest: " + r.test +
        "\nValue: " + r.value + " " + r.unit +
        "\nReference Range: " + r.range +
        "\nStatus: " + r.status +
        "\nRemarks: " + (r.remarks || "N/A")
    );
}

function exportResults() {
    const headers = [
        "Result ID", "Patient", "Test", "Value",
        "Unit", "Reference Range", "Status", "Remarks"
    ];

    const rows = results.map(r => [
        r.id, r.patient, r.test, r.value,
        r.unit, r.range, r.status, r.remarks
    ]);

    const csv = [headers, ...rows]
        .map(row => row.map(value =>
            `"${String(value ?? "").replace(/"/g, '""')}"`
        ).join(","))
        .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
        type: "text/csv;charset=utf-8;"
    });

    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "smartpath-results.csv";
    link.click();
    URL.revokeObjectURL(link.href);
}

document.getElementById("resultSearch").addEventListener("input", renderResults);
document.getElementById("resultFilter").addEventListener("change", renderResults);

renderResults();
