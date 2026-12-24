
/* =========================================
   SMARTPATH - APPOINTMENT MANAGEMENT
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    // DOM Elements
    const bookingForm = document.getElementById("bookingForm");
    const bookingModal = document.getElementById("bookingModal");

    const openModalBtn = document.getElementById("openModalBtn");
    const closeModalBtn = document.getElementById("closeModalBtn");
    const cancelModalBtn = document.getElementById("cancelModalBtn");

    const bookingTableBody = document.getElementById("bookingTableBody");
    const emptyState = document.getElementById("emptyState");

    const searchInput = document.getElementById("searchInput");
    const statusFilter = document.getElementById("statusFilter");

    const patientName = document.getElementById("patientName");
    const testName = document.getElementById("testName");
    const doctorName = document.getElementById("doctorName");

    const appointmentDate = document.getElementById("appointmentDate");
    const appointmentTime = document.getElementById("appointmentTime");
    const bookingStatus = document.getElementById("bookingStatus");

    const bookingId = document.getElementById("bookingId");
    const modalTitle = document.getElementById("modalTitle");

    // LocalStorage Key
    const STORAGE_KEY = "smartpath_bookings";

    // Get today's date
    const today = new Date().toISOString().split("T")[0];

    appointmentDate.min = today;

    // Load booking data
    let bookings = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

    // Demo patient data (used if Patients data is unavailable)
    const demoPatients = [
        { id: "P001", name: "Rahim Ahmed" },
        { id: "P002", name: "Nusrat Jahan" },
        { id: "P003", name: "Karim Hasan" },
        { id: "P004", name: "Ayesha Akter" }
    ];

    // Load related data from LocalStorage
    function getPatients() {
        const saved = JSON.parse(localStorage.getItem("smartpath_patients"));

        if (Array.isArray(saved) && saved.length > 0) {
            return saved;
        }

        return demoPatients;
    }

    function getTests() {
        return JSON.parse(localStorage.getItem("smartpath_tests")) || [];
    }

    function getDoctors() {
        return JSON.parse(localStorage.getItem("smartpath_doctors")) || [];
    }

    // Get display name from different possible field names
    function getName(item) {
        return item.name || item.fullName || item.patientName || "Unnamed";
    }

    // Populate dropdowns
    function loadDropdowns() {

        const patients = getPatients();
        const tests = getTests();
        const doctors = getDoctors();

        patientName.innerHTML = '<option value="">Select Patient</option>';

        patients.forEach(patient => {
            const name = getName(patient);

            patientName.innerHTML += `
                <option value="${escapeHTML(name)}">
                    ${escapeHTML(name)}
                </option>
            `;
        });

        testName.innerHTML = '<option value="">Select Test</option>';

        tests.forEach(test => {
            const name = getName(test);

            testName.innerHTML += `
                <option value="${escapeHTML(name)}">
                    ${escapeHTML(name)}
                </option>
            `;
        });

        doctorName.innerHTML = '<option value="">Select Doctor</option>';

        doctors.forEach(doctor => {
            const name = getName(doctor);

            doctorName.innerHTML += `
                <option value="${escapeHTML(name)}">
                    ${escapeHTML(name)}
                </option>
            `;
        });
    }

    // Escape HTML to safely display user-entered values
    function escapeHTML(value) {
        return String(value ?? "").replace(/[&<>"']/g, character => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        })[character]);
    }

    // Save bookings
    function saveBookings() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
    }

    // Generate booking ID
    function generateBookingID() {
        let id;

        do {
            id = "BK" + Date.now().toString().slice(-8);
        } while (bookings.some(booking => booking.id === id));

        return id;
    }

    // Format date
    function formatDate(date) {
        if (!date) return "-";

        const parts = date.split("-");

        if (parts.length !== 3) return date;

        return `${parts[2]}/${parts[1]}/${parts[0]}`;
    }

    // Update statistics
    function updateStatistics() {

        document.getElementById("totalBookings").textContent =
            bookings.length;

        document.getElementById("todayBookings").textContent =
            bookings.filter(booking => booking.date === today).length;

        document.getElementById("pendingBookings").textContent =
            bookings.filter(booking => booking.status === "Pending").length;

        document.getElementById("completedBookings").textContent =
            bookings.filter(booking => booking.status === "Completed").length;
    }

    // Render booking table
    function renderBookings() {

        const searchTerm = searchInput.value.toLowerCase().trim();
        const selectedStatus = statusFilter.value;

        const filteredBookings = bookings.filter(booking => {

            const searchableText = `
                ${booking.id}
                ${booking.patient}
                ${booking.test}
                ${booking.doctor}
            `.toLowerCase();

            const matchesSearch = searchableText.includes(searchTerm);

            const matchesStatus =
                selectedStatus === "All" ||
                booking.status === selectedStatus;

            return matchesSearch && matchesStatus;
        });

        bookingTableBody.innerHTML = "";

        if (filteredBookings.length === 0) {
            emptyState.style.display = "block";
        } else {
            emptyState.style.display = "none";
        }

        filteredBookings.forEach(booking => {

            const row = document.createElement("tr");

            row.innerHTML = `
                <td><strong>${escapeHTML(booking.id)}</strong></td>

                <td>${escapeHTML(booking.patient)}</td>

                <td>${escapeHTML(booking.test)}</td>

                <td>${escapeHTML(booking.doctor)}</td>

                <td>${formatDate(booking.date)}</td>

                <td>${escapeHTML(booking.time)}</td>

                <td>৳${Number(booking.amount || 0).toLocaleString("en-BD")}</td>

                <td>
                    <span class="status ${escapeHTML(booking.status)}">
                        ${escapeHTML(booking.status)}
                    </span>
                </td>

                <td>
                    <button class="action-btn edit-btn"
                        data-action="edit"
                        data-id="${escapeHTML(booking.id)}"
                        title="Edit">
                        <i class="fa-solid fa-pen-to-square"></i>
                    </button>

                    <button class="action-btn delete-btn"
                        data-action="delete"
                        data-id="${escapeHTML(booking.id)}"
                        title="Delete">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </td>
            `;

            bookingTableBody.appendChild(row);
        });

        updateStatistics();
    }

    // Open modal
    function openModal() {
        bookingModal.classList.add("show");
    }

    // Close modal
    function closeModal() {
        bookingModal.classList.remove("show");
        bookingForm.reset();
        bookingId.value = "";
        modalTitle.textContent = "New Appointment";
        bookingStatus.value = "Pending";
        loadDropdowns();
    }

    // Open new appointment modal
    openModalBtn.addEventListener("click", () => {

        bookingForm.reset();
        bookingId.value = "";
        modalTitle.textContent = "New Appointment";

        loadDropdowns();

        bookingStatus.value = "Pending";

        openModal();
    });

    // Close modal buttons
    closeModalBtn.addEventListener("click", closeModal);
    cancelModalBtn.addEventListener("click", closeModal);

    // Close modal when clicking outside
    bookingModal.addEventListener("click", event => {
        if (event.target === bookingModal) {
            closeModal();
        }
    });

    // Add / Update booking
    bookingForm.addEventListener("submit", event => {

        event.preventDefault();

        const patient = patientName.value;
        const test = testName.value;
        const doctor = doctorName.value;

        const date = appointmentDate.value;
        const time = appointmentTime.value;
        const status = bookingStatus.value;

        if (!patient || !test || !doctor || !date || !time) {
            alert("Please complete all required fields.");
            return;
        }

        if (date < today) {
            alert("Please select today or a future date.");
            return;
        }

        const tests = getTests();

        const selectedTest = tests.find(item =>
            getName(item) === test
        );

        const amount = Number(selectedTest?.price || 0);

        const existingID = bookingId.value;

        if (existingID) {

            const index = bookings.findIndex(
                booking => booking.id === existingID
            );

            if (index !== -1) {

                bookings[index] = {
                    ...bookings[index],
                    patient,
                    test,
                    doctor,
                    date,
                    time,
                    status,
                    amount
                };
            }

            alert("Appointment updated successfully!");

        } else {

            const newBooking = {
                id: generateBookingID(),
                patient,
                test,
                doctor,
                date,
                time,
                status,
                amount,
                createdAt: new Date().toISOString()
            };

            bookings.unshift(newBooking);

            alert("Appointment added successfully!");
        }

        saveBookings();
        renderBookings();
        closeModal();
    });

    // Edit and Delete actions
    bookingTableBody.addEventListener("click", event => {

        const button = event.target.closest("button[data-action]");

        if (!button) return;

        const action = button.dataset.action;
        const id = button.dataset.id;

        if (action === "edit") {
            editBooking(id);
        }

        if (action === "delete") {
            deleteBooking(id);
        }
    });

    // Edit booking
    function editBooking(id) {

        const booking = bookings.find(item => item.id === id);

        if (!booking) return;

        loadDropdowns();

        bookingId.value = booking.id;

        patientName.value = booking.patient;
        testName.value = booking.test;
        doctorName.value = booking.doctor;

        appointmentDate.value = booking.date;
        appointmentTime.value = booking.time;
        bookingStatus.value = booking.status;

        modalTitle.textContent = "Edit Appointment";

        openModal();
    }

    // Delete booking
    function deleteBooking(id) {

        const booking = bookings.find(item => item.id === id);

        if (!booking) return;

        const confirmDelete = confirm(
            `Are you sure you want to delete appointment ${id}?`
        );

        if (!confirmDelete) return;

        bookings = bookings.filter(item => item.id !== id);

        saveBookings();
        renderBookings();

        alert("Appointment deleted successfully!");
    }

    // Search
    searchInput.addEventListener("input", renderBookings);

    // Status filter
    statusFilter.addEventListener("change", renderBookings);

    // Initial load
    loadDropdowns();
    renderBookings();

});
