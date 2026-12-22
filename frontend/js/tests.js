
 // ======================================
 // SMARTPATH - LAB TEST MANAGEMENT
 // ======================================

// DEMO TEST DATA
let tests = [
    {
        id: "TST-1001",
        name: "Complete Blood Count (CBC)",
        category: "Hematology",
        sample: "Blood",
        price: 500,
        tat: "6 Hours",
        status: "Active",
        description: "Complete blood count analysis."
    },
    {
        id: "TST-1002",
        name: "Blood Sugar (Fasting)",
        category: "Biochemistry",
        sample: "Blood",
        price: 200,
        tat: "3 Hours",
        status: "Active",
        description: "Fasting blood glucose test."
    },
    {
        id: "TST-1003",
        name: "Lipid Profile",
        category: "Biochemistry",
        sample: "Blood",
        price: 800,
        tat: "8 Hours",
        status: "Active",
        description: "Cholesterol and lipid analysis."
    },
    {
        id: "TST-1004",
        name: "Urine R/E",
        category: "Urine Analysis",
        sample: "Urine",
        price: 250,
        tat: "4 Hours",
        status: "Active",
        description: "Routine urine examination."
    },
    {
        id: "TST-1005",
        name: "Blood Culture",
        category: "Microbiology",
        sample: "Blood",
        price: 1200,
        tat: "72 Hours",
        status: "Active",
        description: "Blood culture examination."
    },
    {
        id: "TST-1006",
        name: "Thyroid Profile",
        category: "Immunology",
        sample: "Serum",
        price: 1500,
        tat: "24 Hours",
        status: "Inactive",
        description: "Thyroid hormone profile."
    }
];


// DOM ELEMENTS
const testTableBody =
    document.getElementById("testTableBody");

const testModal =
    document.getElementById("testModal");

const testForm =
    document.getElementById("testForm");

const openModalBtn =
    document.getElementById("openModal");

const closeModalBtn =
    document.getElementById("closeModal");

const cancelModalBtn =
    document.getElementById("cancelModal");

const testSearch =
    document.getElementById("testSearch");

const categoryFilter =
    document.getElementById("categoryFilter");

const testStatusFilter =
    document.getElementById("testStatusFilter");


// LOAD SAVED DATA
const savedTests = localStorage.getItem("smartpath_tests");

if (savedTests) {
    try {
        const parsed = JSON.parse(savedTests);

        if (Array.isArray(parsed)) {
            tests = parsed;
        }
    } catch (error) {
        console.error("Unable to load test data:", error);
    }
}


// SAVE DATA
function saveTests() {

    localStorage.setItem(
        "smartpath_tests",
        JSON.stringify(tests)
    );

}


// UPDATE STATISTICS
function updateStatistics() {

    document.getElementById("totalTests").textContent =
        tests.length;

    document.getElementById("activeTests").textContent =
        tests.filter(test => test.status === "Active").length;

    document.getElementById("totalCategories").textContent =
        new Set(tests.map(test => test.category)).size;

    const average = tests.length
        ? tests.reduce((sum, test) => sum + Number(test.price), 0) / tests.length
        : 0;

    document.getElementById("averagePrice").textContent =
        "৳" + Math.round(average).toLocaleString("en-US");

}


// DISPLAY TESTS
function displayTests() {

    const searchValue =
        testSearch.value.toLowerCase().trim();

    const selectedCategory =
        categoryFilter.value;

    const selectedStatus =
        testStatusFilter.value;

    const filteredTests = tests.filter(test => {

        const matchesSearch =
            test.name.toLowerCase().includes(searchValue) ||
            test.id.toLowerCase().includes(searchValue) ||
            test.category.toLowerCase().includes(searchValue) ||
            test.sample.toLowerCase().includes(searchValue);

        const matchesCategory =
            selectedCategory === "All" ||
            test.category === selectedCategory;

        const matchesStatus =
            selectedStatus === "All" ||
            test.status === selectedStatus;

        return matchesSearch && matchesCategory && matchesStatus;

    });

    testTableBody.innerHTML = "";

    if (filteredTests.length === 0) {

        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 8;
        cell.className = "empty-row";
        cell.textContent = "No laboratory tests found.";

        row.appendChild(cell);
        testTableBody.appendChild(row);

    } else {

        filteredTests.forEach(test => {

            const index = tests.indexOf(test);

            const row = document.createElement("tr");

            const values = [
                test.id,
                test.name,
                test.category,
                test.sample,
                "৳" + Number(test.price).toLocaleString("en-US"),
                test.tat
            ];

            values.forEach((value, i) => {

                const cell = document.createElement("td");

                cell.textContent = value;

                if (i === 0) cell.className = "test-id";
                if (i === 1) cell.className = "test-name";
                if (i === 2) cell.className = "test-category";
                if (i === 4) cell.className = "test-price";

                row.appendChild(cell);

            });


            // STATUS
            const statusCell = document.createElement("td");

            const badge = document.createElement("span");

            badge.className =
                "status-badge " + test.status.toLowerCase();

            badge.textContent = test.status;

            statusCell.appendChild(badge);

            row.appendChild(statusCell);


            // ACTIONS
            const actionCell = document.createElement("td");

            const actionDiv = document.createElement("div");

            actionDiv.className = "action-buttons";

            const editButton = document.createElement("button");

            editButton.type = "button";
            editButton.title = "Edit Test";
            editButton.innerHTML =
                '<i class="fa-solid fa-pen"></i>';

            editButton.addEventListener("click", () => {
                editTest(index);
            });


            const deleteButton = document.createElement("button");

            deleteButton.type = "button";
            deleteButton.className = "delete-btn";
            deleteButton.title = "Delete Test";

            deleteButton.innerHTML =
                '<i class="fa-solid fa-trash"></i>';

            deleteButton.addEventListener("click", () => {
                deleteTest(index);
            });

            actionDiv.appendChild(editButton);
            actionDiv.appendChild(deleteButton);

            actionCell.appendChild(actionDiv);

            row.appendChild(actionCell);

            testTableBody.appendChild(row);

        });

    }

    document.getElementById("recordCount").textContent =
        `Showing ${filteredTests.length} of ${tests.length} tests`;

    updateStatistics();

}


// GENERATE TEST ID
function generateTestID() {

    let maxNumber = 1000;

    tests.forEach(test => {

        const number = parseInt(
            test.id.replace("TST-", ""),
            10
        );

        if (!isNaN(number) && number > maxNumber) {
            maxNumber = number;
        }

    });

    return `TST-${maxNumber + 1}`;

}


// OPEN MODAL
function openModal() {

    testForm.reset();

    document.getElementById("editIndex").value = "";

    document.getElementById("modalTitle").textContent =
        "Add New Test";

    document.getElementById("testStatus").value = "Active";

    testModal.classList.add("show");

}


// CLOSE MODAL
function closeModal() {

    testModal.classList.remove("show");

    testForm.reset();

}


// ADD OR UPDATE TEST
testForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const editIndex =
        document.getElementById("editIndex").value;

    const testData = {

        id: editIndex !== ""
            ? tests[Number(editIndex)].id
            : generateTestID(),

        name:
            document.getElementById("testName").value.trim(),

        category:
            document.getElementById("testCategory").value,

        sample:
            document.getElementById("sampleType").value,

        price:
            Number(document.getElementById("testPrice").value),

        tat:
            document.getElementById("testTat").value.trim(),

        status:
            document.getElementById("testStatus").value,

        description:
            document.getElementById("testDescription").value.trim()

    };

    if (
        !testData.name ||
        !testData.category ||
        !testData.sample ||
        !testData.tat ||
        testData.price < 0 ||
        !Number.isFinite(testData.price)
    ) {

        alert("Please fill in all required fields correctly.");
        return;

    }

    if (editIndex !== "") {

        tests[Number(editIndex)] = testData;

        alert("Laboratory test updated successfully!");

    } else {

        tests.push(testData);

        alert("New laboratory test added successfully!");

    }

    saveTests();

    displayTests();

    closeModal();

});


// EDIT TEST
function editTest(index) {

    const test = tests[index];

    document.getElementById("editIndex").value = index;

    document.getElementById("testName").value =
        test.name;

    document.getElementById("testCategory").value =
        test.category;

    document.getElementById("sampleType").value =
        test.sample;

    document.getElementById("testPrice").value =
        test.price;

    document.getElementById("testTat").value =
        test.tat;

    document.getElementById("testStatus").value =
        test.status;

    document.getElementById("testDescription").value =
        test.description || "";

    document.getElementById("modalTitle").textContent =
        "Edit Laboratory Test";

    testModal.classList.add("show");

}


// DELETE TEST
function deleteTest(index) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this laboratory test?"
    );

    if (!confirmDelete) return;

    tests.splice(index, 1);

    saveTests();

    displayTests();

    alert("Laboratory test deleted successfully!");

}


// EVENT LISTENERS
openModalBtn.addEventListener("click", openModal);

closeModalBtn.addEventListener("click", closeModal);

cancelModalBtn.addEventListener("click", closeModal);

testSearch.addEventListener("input", displayTests);

categoryFilter.addEventListener("change", displayTests);

testStatusFilter.addEventListener("change", displayTests);


// CLOSE MODAL ON OUTSIDE CLICK
testModal.addEventListener("click", function(event) {

    if (event.target === testModal) {
        closeModal();
    }

});


// INITIAL LOAD
displayTests();
