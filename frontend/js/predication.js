
const PREDICTION_KEY = "smartpath_prediction_history";

// Backend prediction endpoint.
// Actual Django URL নিশ্চিত হলে এখানে সেটি বসানো হবে।
const PREDICTION_API_URL = "";

let predictionHistory = JSON.parse(
    localStorage.getItem(PREDICTION_KEY) || "[]"
);

function savePredictionHistory() {
    localStorage.setItem(
        PREDICTION_KEY,
        JSON.stringify(predictionHistory)
    );
}

function escapePrediction(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

function renderPredictionHistory() {
    const tbody = document.getElementById("predictionHistory");

    if (!predictionHistory.length) {
        tbody.innerHTML = `
            <tr>
                <td colspan="6" class="empty">No prediction history available.</td>
            </tr>
        `;
        return;
    }

    tbody.innerHTML = predictionHistory.map(item => `
        <tr>
            <td>${escapePrediction(item.id)}</td>
            <td>${escapePrediction(item.patientId)}</td>
            <td>${escapePrediction(item.testName)}</td>
            <td>${escapePrediction(item.value)} ${escapePrediction(item.unit)}</td>
            <td>${escapePrediction(item.date)}</td>
            <td>
                <span class="status ${item.serviceStatus === "Success" ? "completed" : "pending"}">
                    ${escapePrediction(item.serviceStatus)}
                </span>
            </td>
        </tr>
    `).join("");
}

function showPredictionMessage(title, message) {
    document.getElementById("predictionResult").innerHTML = `
        <div class="result-box">
            <h3>${escapePrediction(title)}</h3>
            <p>${escapePrediction(message)}</p>
        </div>
    `;
}

function clearPrediction() {
    document.getElementById("predictionResult").innerHTML = `
        <div class="empty">
            <p>No prediction generated yet.</p>
            <small>Submit the form to continue.</small>
        </div>
    `;
}

document.getElementById("predictionForm").addEventListener("submit", async function(e) {
    e.preventDefault();

    const payload = {
        patient_id: document.getElementById("patientId").value.trim(),
        booking_id: document.getElementById("bookingId").value.trim() || null,
        age: Number(document.getElementById("age").value),
        test_name: document.getElementById("testName").value,
        test_value: Number(document.getElementById("testValue").value),
        unit: document.getElementById("testUnit").value.trim()
    };

    if (
        !payload.patient_id ||
        !payload.test_name ||
        !payload.unit ||
        !Number.isFinite(payload.age) ||
        !Number.isFinite(payload.test_value)
    ) {
        showPredictionMessage(
            "Invalid Input",
            "Please enter valid patient and test information."
        );
        return;
    }

    if (payload.age < 1 || payload.age > 120) {
        showPredictionMessage(
            "Invalid Age",
            "Please enter an age between 1 and 120."
        );
        return;
    }

    const button = document.getElementById("predictBtn");
    button.disabled = true;
    button.textContent = "Processing...";

    try {
        if (!PREDICTION_API_URL) {
            showPredictionMessage(
                "Prediction API Not Connected",
                "The form is ready, but the Django/ML prediction API URL has not been configured. No medical prediction has been generated. Connect the trained ML model endpoint before using this feature."
            );
            return;
        }

        const response = await fetch(PREDICTION_API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "include",
            body: JSON.stringify(payload)
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.detail || data.error || "Prediction service request failed."
            );
        }

        const item = {
            id: data.prediction_id || "PRED-" + Date.now(),
            patientId: payload.patient_id,
            testName: payload.test_name,
            value: payload.test_value,
            unit: payload.unit,
            date: new Date().toLocaleString(),
            serviceStatus: "Success"
        };

        predictionHistory.unshift(item);
        savePredictionHistory();
        renderPredictionHistory();

        const result = data.prediction ?? data.result ?? data.predicted_class;

        showPredictionMessage(
            "Prediction Service Response",
            result !== undefined
                ? "API response received: " + JSON.stringify(result) +
                  ". This output must be interpreted by a qualified healthcare professional."
                : "The prediction service responded successfully. Check the returned API data."
        );

    } catch (error) {
        showPredictionMessage(
            "Prediction Failed",
            error.message || "Unable to connect to the prediction service."
        );
    } finally {
        button.disabled = false;
        button.textContent = "Run Prediction";
    }
});

function exportPredictions() {
    const headers = [
        "Prediction ID",
        "Patient ID",
        "Test Name",
        "Input Value",
        "Unit",
        "Date",
        "Service Status"
    ];

    const rows = predictionHistory.map(item => [
        item.id,
        item.patientId,
        item.testName,
        item.value,
        item.unit,
        item.date,
        item.serviceStatus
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
    link.download = "smartpath-prediction-history.csv";
    link.click();
    URL.revokeObjectURL(link.href);
}

renderPredictionHistory();
