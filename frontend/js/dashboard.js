
/* =================================
   SMARTPATH - DASHBOARD JAVASCRIPT
================================= */

// 1. MOBILE SIDEBAR TOGGLE

const menuToggle = document.getElementById("menuToggle");
const sidebar = document.getElementById("sidebar");

if (menuToggle && sidebar) {
    menuToggle.addEventListener("click", () => {
        sidebar.classList.toggle("show");
    });

    document.addEventListener("click", (event) => {
        if (
            window.innerWidth <= 900 &&
            !sidebar.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {
            sidebar.classList.remove("show");
        }
    });
}


// 2. CURRENT DATE

const currentDate = document.getElementById("currentDate");

if (currentDate) {
    currentDate.textContent = new Intl.DateTimeFormat("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    }).format(new Date());
}


// 3. PATIENT ANALYTICS CHART

const patientCanvas = document.getElementById("patientChart");

let patientChart;

if (patientCanvas && typeof Chart !== "undefined") {

    patientChart = new Chart(patientCanvas, {
        type: "line",

        data: {
            labels: ["July", "August", "September", "October", "November", "December"],

            datasets: [{
                label: "Patients",
                data: [120, 190, 160, 250, 210, 320],

                borderColor: "#2563eb",
                backgroundColor: "rgba(37, 99, 235, 0.10)",

                fill: true,
                tension: 0.4,

                borderWidth: 3,
                pointRadius: 4,
                pointBackgroundColor: "#2563eb",
                pointBorderColor: "#ffffff",
                pointBorderWidth: 2
            }]
        },

        options: {
            responsive: true,
            maintainAspectRatio: false,

            plugins: {
                legend: {
                    display: false
                },

                tooltip: {
                    backgroundColor: "#101c36",
                    padding: 12,
                    displayColors: false
                }
            },

            scales: {
                y: {
                    beginAtZero: true,

                    grid: {
                        color: "#edf0f5"
                    },

                    border: {
                        display: false
                    },

                    ticks: {
                        font: {
                            size: 10
                        },
                        color: "#8490a5"
                    }
                },

                x: {
                    grid: {
                        display: false
                    },

                    border: {
                        display: false
                    },

                    ticks: {
                        font: {
                            size: 10
                        },
                        color: "#8490a5"
                    }
                }
            }
        }
    });
}


// 4. CHART FILTER

const chartFilter = document.getElementById("chartFilter");

if (chartFilter && patientChart) {

    chartFilter.addEventListener("change", function () {

        if (this.value === "yearly") {

            patientChart.data.labels = [
                "January", "February", "March",
                "April", "May", "June",
                "July", "August", "September",
                "October", "November", "December"
            ];

            patientChart.data.datasets[0].data = [
                100, 130, 150, 170, 190, 210,
                180, 220, 250, 270, 290, 320
            ];

        } else {

            patientChart.data.labels = [
                "July", "August", "September",
                "October", "November", "December"
            ];

            patientChart.data.datasets[0].data = [
                120, 190, 160, 250, 210, 320
            ];
        }

        patientChart.update();
    });
}


// 5. TEST DISTRIBUTION DOUGHNUT CHART

const testCanvas = document.getElementById("testChart");

if (testCanvas && typeof Chart !== "undefined") {

    new Chart(testCanvas, {

        type: "doughnut",

        data: {
            labels: [
                "Blood Test",
                "Urine Test",
                "X-Ray",
                "Others"
            ],

            datasets: [{
                data: [40, 25, 20, 15],

                backgroundColor: [
                    "#2563eb",
                    "#9775e5",
                    "#18a66a",
                    "#f59e0b"
                ],

                borderWidth: 3,
                borderColor: "#ffffff",
                hoverOffset: 6
            }]
        },

        options: {
            responsive: true,
            maintainAspectRatio: false,

            cutout: "72%",

            plugins: {
                legend: {
                    display: false
                },

                tooltip: {
                    backgroundColor: "#101c36",
                    padding: 12
                }
            }
        }
    });
}


// 6. LOGOUT CONFIRMATION

const logoutLink = document.querySelector(".logout");

if (logoutLink) {
    logoutLink.addEventListener("click", function(event) {

        const confirmLogout = confirm(
            "Are you sure you want to logout?"
        );

        if (!confirmLogout) {
            event.preventDefault();
        }
    });
}

console.log("SmartPath Dashboard initialized successfully.");
