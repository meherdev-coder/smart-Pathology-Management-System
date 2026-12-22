
// =====================================
// SMARTPATH - PATIENT MANAGEMENT
// =====================================

// Demo patient data
let patients = [
    {
        id: "PT-1001",
        name: "Rahim Khan",
        age: 32,
        gender: "Male",
        phone: "01712345678",
        blood: "A+",
        email: "rahim@gmail.com",
        address: "Dhaka"
    },
    {
        id: "PT-1002",
        name: "Sumaiya Akter",
        age: 25,
        gender: "Female",
        phone: "01812345678",
        blood: "B+",
        email: "sumaiya@gmail.com",
        address: "Mirpur, Dhaka"
    },
    {
        id: "PT-1003",
        name: "Mahmud Hasan",
        age: 40,
        gender: "Male",
        phone: "01912345678",
        blood: "O+",
        email: "mahmud@gmail.com",
        address: "Uttara, Dhaka"
    },
    {
        id: "PT-1004",
        name: "Nusrat Jahan",
        age: 29,
        gender: "Female",
        phone: "01612345678",
        blood: "AB+",
        email: "nusrat@gmail.com",
        address: "Agargaon, Dhaka"
    },
    {
        id: "PT-1005",
        name: "Arif Hossain",
        age: 35,
        gender: "Male",
        phone: "01512345678",
        blood: "B-",
        email: "arif@gmail.com",
        address: "Mohammadpur, Dhaka"
    }
];

// DOM Elements
const patientTableBody = document.getElementById("patientTableBody");
const patientModal = document.getElementById("patientModal");
const patientForm = document.getElementById("patientForm");

const openModalBtn = document.getElementById("openModal");
const closeModalBtn = document.getElementById("closeModal");
const cancelModalBtn = document.getElementById("cancelModal");

const patientSearch = document.getElementById("patientSearch");
const genderFilter = document.getElementById("genderFilter");

// Load saved demo data
const savedPatients = localStorage.getItem("smartpath_patients");

if (savedPatients) {
    try {
        const parsed = JSON.parse(savedPatients);

        if (Array.isArray(parsed)) {
            patients = parsed;
        }
    } catch (error) {
        console.error("Unable to load patient data:", error);
    }
}

// Save demo data
function savePatients() {
    localStorage.setItem(
        "smartpath_patients",
        JSON.stringify(patients)
    );
}

// Update statistics
function updateStatistics() {
    document.getElementById("totalPatients").textContent =
        patients.length;

    document.getElementById("malePatients").textContent =
        patients.filter(p => p.gender === "Male").length;

    document.getElementById("femalePatients").textContent =
        patients.filter(p => p.gender === "Female").length;

    // Demo registration count
    document.getElementById("newPatients").textContent =
        patients.length;
}

// Display patient table
function displayPatients() {

    const searchValue = patientSearch.value.toLowerCase().trim();
    const selectedGender = genderFilter.value;

    const filteredPatients = patients.filter(patient => {

        const matchesSearch =
            patient.name.toLowerCase().includes(searchValue) ||
            patient.id.toLowerCase().includes(searchValue) ||
            patient.phone.includes(searchValue);

        const matchesGender =
            selectedGender === "All" ||
            patient.gender === selectedGender;

        return matchesSearch && matchesGender;
    });

    patientTableBody.innerHTML = "";

    if (filteredPatients.length === 0) {

        patientTableBody.innerHTML = `
            <tr>
                <td colspan="7" class="empty-row">
                    <i class="fa-solid fa-users"></i>
                    <p>No patients found.</p>
                </td>
            </tr>
        `;

    } else {

        filteredPatients.forEach(patient => {

            const index = patients.indexOf(patient);

            const row = document.createElement("tr");

            const cells = [
                patient.id,
                patient.name,
                patient.age,
                patient.gender,
                patient.phone,
                patient.blood || "N/A"
            ];

            cells.forEach((value, i) => {

                const cell = document.createElement("td");

                if (i === 0) {
                    cell.className = "patient-id";
                }

                if (i === 1) {
                    cell.className = "patient-name";
                }

                if (i === 3) {
                    const badge = document.createElement("span");
                    badge.className = "gender-badge";
                    badge.textContent = value;
                    cell.appendChild(badge);
                } else {
                    cell.textContent = value;
                }

                row.appendChild(cell);
            });

            const actionCell = document.createElement("td");

            actionCell.innerHTML = `
                <div class="action-buttons">
                    <button type="button" class="edit-btn" title="Edit Patient">
                        <i class="fa-solid fa-pen"></i>
                    </button>

                    <button type="button" class="delete-btn" title="Delete Patient">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </div>
            `;

            actionCell.querySelector(".edit-btn")
                .addEventListener("click", () => editPatient(index));

            actionCell.querySelector(".delete-btn")
                .addEventListener("click", () => deletePatient(index));

            row.appendChild(actionCell);

            patientTableBody.appendChild(row);
        });
    }

    document.getElementById("recordCount").textContent =
        `Showing ${filteredPatients.length} of ${patients.length} patients`;

    updateStatistics();
}

// Open modal
function openModal() {
    patientForm.reset();

    document.getElementById("editIndex").value = "";

    document.getElementById("modalTitle").textContent =
        "Add New Patient";

    patientModal.classList.add("show");
}

// Close modal
function closeModal() {
    patientModal.classList.remove("show");
    patientForm.reset();
}

// Generate Patient ID
function generatePatientID() {

    let maxNumber = 1000;

    patients.forEach(patient => {
        const number = parseInt(patient.id.replace("PT-", ""), 10);

        if (!isNaN(number) && number > maxNumber) {
            maxNumber = number;
        }
    });

    return `PT-${maxNumber + 1}`;
}

// Add or Update Patient
patientForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const editIndex = document.getElementById("editIndex").value;

    const patientData = {

        id: editIndex !== ""
            ? patients[Number(editIndex)].id
            : generatePatientID(),

        name: document.getElementById("patientName").value.trim(),

        age: Number(document.getElementById("patientAge").value),

        gender: document.getElementById("patientGender").value,

        phone: document.getElementById("patientPhone").value.trim(),

        blood: document.getElementById("patientBlood").value,

        email: document.getElementById("patientEmail").value.trim(),

        address: document.getElementById("patientAddress").value.trim()
    };

    if (!patientData.name || !patientData.gender ||
        !patientData.phone || !patientData.age) {
        alert("Please fill in all required fields.");
        return;
    }

    if (editIndex !== "") {

        patients[Number(editIndex)] = patientData;

        alert("Patient updated successfully!");

    } else {

        patients.push(patientData);

        alert("New patient added successfully!");
    }

    savePatients();
    displayPatients();
    closeModal();
});

// Edit Patient
function editPatient(index) {

    const patient = patients[index];

    document.getElementById("editIndex").value = index;

    document.getElementById("patientName").value = patient.name;
    document.getElementById("patientAge").value = patient.age;
    document.getElementById("patientGender").value = patient.gender;
    document.getElementById("patientPhone").value = patient.phone;
    document.getElementById("patientBlood").value = patient.blood;
    document.getElementById("patientEmail").value = patient.email;
    document.getElementById("patientAddress").value = patient.address;

    document.getElementById("modalTitle").textContent =
        "Edit Patient Information";

    patientModal.classList.add("show");
}

// Delete Patient
function deletePatient(index) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this patient?"
    );

    if (!confirmDelete) return;

    patients.splice(index, 1);

    savePatients();
    displayPatients();

    alert("Patient deleted successfully!");
}

// Event Listeners
openModalBtn.addEventListener("click", openModal);

closeModalBtn.addEventListener("click", closeModal);

cancelModalBtn.addEventListener("click", closeModal);

patientSearch.addEventListener("input", displayPatients);

genderFilter.addEventListener("change", displayPatients);

// Close modal by clicking outside
patientModal.addEventListener("click", function(event) {

    if (event.target === patientModal) {
        closeModal();
    }
});

// Initial load
displayPatients();
