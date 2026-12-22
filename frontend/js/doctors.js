
// ======================================
// SMARTPATH - DOCTOR MANAGEMENT SYSTEM
// ======================================

// Demo Doctor Data
let doctors = [
    {
        id: "DR-1001",
        name: "Dr. Rahman Ahmed",
        specialization: "Pathologist",
        department: "Pathology",
        phone: "01712345678",
        email: "rahman@gmail.com",
        experience: 12,
        status: "Available",
        fee: 800
    },
    {
        id: "DR-1002",
        name: "Dr. Nusrat Jahan",
        specialization: "Hematologist",
        department: "Hematology",
        phone: "01812345678",
        email: "nusrat@gmail.com",
        experience: 8,
        status: "Available",
        fee: 700
    },
    {
        id: "DR-1003",
        name: "Dr. Mahmud Hasan",
        specialization: "Biochemist",
        department: "Biochemistry",
        phone: "01912345678",
        email: "mahmud@gmail.com",
        experience: 10,
        status: "Unavailable",
        fee: 900
    },
    {
        id: "DR-1004",
        name: "Dr. Sumaiya Akter",
        specialization: "Microbiologist",
        department: "Microbiology",
        phone: "01612345678",
        email: "sumaiya@gmail.com",
        experience: 6,
        status: "Available",
        fee: 600
    },
    {
        id: "DR-1005",
        name: "Dr. Arif Hossain",
        specialization: "Radiologist",
        department: "Radiology",
        phone: "01512345678",
        email: "arif@gmail.com",
        experience: 15,
        status: "Available",
        fee: 1000
    }
];

// DOM Elements
const doctorTableBody =
    document.getElementById("doctorTableBody");

const doctorModal =
    document.getElementById("doctorModal");

const doctorForm =
    document.getElementById("doctorForm");

const openModalBtn =
    document.getElementById("openModal");

const closeModalBtn =
    document.getElementById("closeModal");

const cancelModalBtn =
    document.getElementById("cancelModal");

const doctorSearch =
    document.getElementById("doctorSearch");

const departmentFilter =
    document.getElementById("departmentFilter");

const statusFilter =
    document.getElementById("statusFilter");


// LOAD SAVED DATA
const savedDoctors = localStorage.getItem("smartpath_doctors");

if (savedDoctors) {
    try {
        const parsed = JSON.parse(savedDoctors);

        if (Array.isArray(parsed)) {
            doctors = parsed;
        }
    } catch (error) {
        console.error("Doctor data loading error:", error);
    }
}


// SAVE DATA
function saveDoctors() {

    localStorage.setItem(
        "smartpath_doctors",
        JSON.stringify(doctors)
    );

}


// UPDATE STATISTICS
function updateStatistics() {

    document.getElementById("totalDoctors").textContent =
        doctors.length;

    document.getElementById("availableDoctors").textContent =
        doctors.filter(doctor =>
            doctor.status === "Available"
        ).length;

    document.getElementById("specialists").textContent =
        new Set(
            doctors.map(doctor => doctor.specialization)
        ).size;

    document.getElementById("totalDepartments").textContent =
        new Set(
            doctors.map(doctor => doctor.department)
        ).size;

}


// DISPLAY DOCTORS
function displayDoctors() {

    const searchValue =
        doctorSearch.value.toLowerCase().trim();

    const selectedDepartment =
        departmentFilter.value;

    const selectedStatus =
        statusFilter.value;

    const filteredDoctors = doctors.filter(doctor => {

        const matchesSearch =

            doctor.name.toLowerCase().includes(searchValue) ||

            doctor.id.toLowerCase().includes(searchValue) ||

            doctor.specialization.toLowerCase().includes(searchValue) ||

            doctor.phone.includes(searchValue);

        const matchesDepartment =
            selectedDepartment === "All" ||
            doctor.department === selectedDepartment;

        const matchesStatus =
            selectedStatus === "All" ||
            doctor.status === selectedStatus;

        return (
            matchesSearch &&
            matchesDepartment &&
            matchesStatus
        );

    });

    doctorTableBody.innerHTML = "";

    if (filteredDoctors.length === 0) {

        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 7;
        cell.className = "empty-row";
        cell.textContent = "No doctors found.";

        row.appendChild(cell);
        doctorTableBody.appendChild(row);

    } else {

        filteredDoctors.forEach(doctor => {

            const index = doctors.indexOf(doctor);

            const row = document.createElement("tr");

            const values = [
                doctor.id,
                doctor.name,
                doctor.specialization,
                doctor.department,
                doctor.phone
            ];

            values.forEach((value, i) => {

                const cell = document.createElement("td");
                cell.textContent = value;

                if (i === 0) {
                    cell.className = "doctor-id";
                }

                if (i === 1) {
                    cell.className = "doctor-name";
                }

                if (i === 2) {
                    cell.className = "specialization";
                }

                row.appendChild(cell);

            });

            // STATUS CELL
            const statusCell = document.createElement("td");

            const statusBadge = document.createElement("span");

            statusBadge.className =
                "status-badge " +
                doctor.status.toLowerCase();

            statusBadge.textContent = doctor.status;

            statusCell.appendChild(statusBadge);
            row.appendChild(statusCell);


            // ACTION BUTTONS
            const actionCell = document.createElement("td");

            const actionDiv = document.createElement("div");

            actionDiv.className = "action-buttons";

            const editButton = document.createElement("button");

            editButton.type = "button";
            editButton.className = "edit-btn";
            editButton.title = "Edit Doctor";
            editButton.innerHTML =
                '<i class="fa-solid fa-pen"></i>';

            editButton.addEventListener("click", () => {
                editDoctor(index);
            });


            const deleteButton = document.createElement("button");

            deleteButton.type = "button";
            deleteButton.className = "delete-btn";
            deleteButton.title = "Delete Doctor";
            deleteButton.innerHTML =
                '<i class="fa-solid fa-trash"></i>';

            deleteButton.addEventListener("click", () => {
                deleteDoctor(index);
            });

            actionDiv.appendChild(editButton);
            actionDiv.appendChild(deleteButton);

            actionCell.appendChild(actionDiv);

            row.appendChild(actionCell);

            doctorTableBody.appendChild(row);

        });

    }

    document.getElementById("recordCount").textContent =
        `Showing ${filteredDoctors.length} of ${doctors.length} doctors`;

    updateStatistics();

}


// GENERATE DOCTOR ID
function generateDoctorID() {

    let maxNumber = 1000;

    doctors.forEach(doctor => {

        const number = parseInt(
            doctor.id.replace("DR-", ""),
            10
        );

        if (!isNaN(number) && number > maxNumber) {
            maxNumber = number;
        }

    });

    return `DR-${maxNumber + 1}`;

}


// OPEN MODAL
function openModal() {

    doctorForm.reset();

    document.getElementById("editIndex").value = "";

    document.getElementById("modalTitle").textContent =
        "Add New Doctor";

    document.getElementById("doctorStatus").value =
        "Available";

    doctorModal.classList.add("show");

}


// CLOSE MODAL
function closeModal() {

    doctorModal.classList.remove("show");

    doctorForm.reset();

}


// ADD OR UPDATE DOCTOR
doctorForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const editIndex =
        document.getElementById("editIndex").value;

    const doctorData = {

        id: editIndex !== ""
            ? doctors[Number(editIndex)].id
            : generateDoctorID(),

        name:
            document.getElementById("doctorName").value.trim(),

        specialization:
            document.getElementById("doctorSpecialization").value.trim(),

        department:
            document.getElementById("doctorDepartment").value,

        phone:
            document.getElementById("doctorPhone").value.trim(),

        email:
            document.getElementById("doctorEmail").value.trim(),

        experience:
            Number(document.getElementById("doctorExperience").value) || 0,

        status:
            document.getElementById("doctorStatus").value,

        fee:
            Number(document.getElementById("doctorFee").value) || 0

    };

    if (
        !doctorData.name ||
        !doctorData.specialization ||
        !doctorData.department ||
        !doctorData.phone
    ) {

        alert("Please fill in all required fields.");
        return;

    }

    if (editIndex !== "") {

        doctors[Number(editIndex)] = doctorData;

        alert("Doctor updated successfully!");

    } else {

        doctors.push(doctorData);

        alert("New doctor added successfully!");

    }

    saveDoctors();

    displayDoctors();

    closeModal();

});


// EDIT DOCTOR
function editDoctor(index) {

    const doctor = doctors[index];

    document.getElementById("editIndex").value = index;

    document.getElementById("doctorName").value =
        doctor.name;

    document.getElementById("doctorSpecialization").value =
        doctor.specialization;

    document.getElementById("doctorDepartment").value =
        doctor.department;

    document.getElementById("doctorPhone").value =
        doctor.phone;

    document.getElementById("doctorEmail").value =
        doctor.email;

    document.getElementById("doctorExperience").value =
        doctor.experience;

    document.getElementById("doctorStatus").value =
        doctor.status;

    document.getElementById("doctorFee").value =
        doctor.fee;

    document.getElementById("modalTitle").textContent =
        "Edit Doctor Information";

    doctorModal.classList.add("show");

}


// DELETE DOCTOR
function deleteDoctor(index) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this doctor?"
    );

    if (!confirmDelete) {
        return;
    }

    doctors.splice(index, 1);

    saveDoctors();

    displayDoctors();

    alert("Doctor deleted successfully!");

}


// EVENT LISTENERS
openModalBtn.addEventListener("click", openModal);

closeModalBtn.addEventListener("click", closeModal);

cancelModalBtn.addEventListener("click", closeModal);

doctorSearch.addEventListener("input", displayDoctors);

departmentFilter.addEventListener("change", displayDoctors);

statusFilter.addEventListener("change", displayDoctors);


// CLOSE MODAL ON OUTSIDE CLICK
doctorModal.addEventListener("click", function(event) {

    if (event.target === doctorModal) {
        closeModal();
    }

});


// INITIAL LOAD
displayDoctors();
