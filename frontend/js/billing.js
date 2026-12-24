
// =====================================
// SMARTPATH - BILLING MANAGEMENT
// Frontend Demo Version
// =====================================

const STORAGE_KEY = "smartpath_billing_invoices";

let invoices = JSON.parse(
    localStorage.getItem(STORAGE_KEY) || "[]"
);

let selectedInvoice = null;

const $ = (id) => document.getElementById(id);

const invoiceForm = $("invoiceForm");
const invoiceModal = $("invoiceModal");
const detailsModal = $("detailsModal");
const tableBody = $("invoiceTableBody");

// Demo records for first-time preview
if (invoices.length === 0) {
    invoices = [
        {
            id: 1,
            invoiceNumber: "INV-2026-001",
            patientName: "Rahim Khan",
            testName: "Complete Blood Count",
            testCharge: 1500,
            discount: 100,
            totalAmount: 1400,
            paymentMethod: "cash",
            paymentStatus: "paid",
            date: "2026-12-21"
        },
        {
            id: 2,
            invoiceNumber: "INV-2026-002",
            patientName: "Sumaiya Akter",
            testName: "Blood Sugar Test",
            testCharge: 800,
            discount: 0,
            totalAmount: 800,
            paymentMethod: "mobile_banking",
            paymentStatus: "pending",
            date: "2026-12-22"
        },
        {
            id: 3,
            invoiceNumber: "INV-2026-003",
            patientName: "Mahmud Hasan",
            testName: "Lipid Profile",
            testCharge: 1800,
            discount: 100,
            totalAmount: 1700,
            paymentMethod: "card",
            paymentStatus: "paid",
            date: "2026-12-23"
        }
    ];

    saveInvoices();
}

// SAVE DATA
function saveInvoices() {
    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(invoices)
    );
}

// CURRENCY FORMAT
function formatMoney(amount) {
    return "৳" + Number(amount).toLocaleString(
        "en-BD",
        {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }
    );
}

// DATE FORMAT
function formatDate(date) {
    return new Date(date + "T00:00:00").toLocaleDateString(
        "en-GB",
        {
            day: "2-digit",
            month: "short",
            year: "numeric"
        }
    );
}

// STATUS BADGE
function getStatusBadge(status) {
    return `<span class="status ${status}">
        ${status}
    </span>`;
}

// PAYMENT METHOD
function getPaymentMethod(method) {
    const methods = {
        cash: "Cash",
        card: "Card",
        mobile_banking: "Mobile Banking"
    };

    return methods[method] || method;
}

// UPDATE STATISTICS
function updateStatistics() {
    const total = invoices.length;

    const paid = invoices.filter(
        invoice => invoice.paymentStatus === "paid"
    );

    const pending = invoices.filter(
        invoice => invoice.paymentStatus === "pending"
    );

    const revenue = paid.reduce(
        (sum, invoice) => sum + Number(invoice.totalAmount),
        0
    );

    $("totalInvoices").textContent = total;

    $("totalRevenue").textContent = formatMoney(revenue);

    $("pendingPayments").textContent = pending.length;

    $("paidInvoices").textContent = paid.length;
}

// RENDER TABLE
function renderInvoices() {
    const search = $("invoiceSearch").value
        .trim()
        .toLowerCase();

    const status = $("statusFilter").value;

    const method = $("methodFilter").value;

    const filtered = invoices.filter(invoice => {

        const matchesSearch =
            invoice.invoiceNumber.toLowerCase().includes(search) ||
            invoice.patientName.toLowerCase().includes(search) ||
            invoice.testName.toLowerCase().includes(search);

        const matchesStatus =
            status === "all" ||
            invoice.paymentStatus === status;

        const matchesMethod =
            method === "all" ||
            invoice.paymentMethod === method;

        return matchesSearch && matchesStatus && matchesMethod;
    });

    tableBody.innerHTML = "";

    filtered.forEach(invoice => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>
                <span class="invoice-id">
                    ${escapeHTML(invoice.invoiceNumber)}
                </span>
            </td>

            <td>
                <span class="patient-name">
                    ${escapeHTML(invoice.patientName)}
                </span>
            </td>

            <td>${escapeHTML(invoice.testName)}</td>

            <td>${formatDate(invoice.date)}</td>

            <td>
                <span class="amount">
                    ${formatMoney(invoice.totalAmount)}
                </span>
            </td>

            <td>
                <span class="method">
                    ${getPaymentMethod(invoice.paymentMethod)}
                </span>
            </td>

            <td>
                ${getStatusBadge(invoice.paymentStatus)}
            </td>

            <td>
                <div class="action-buttons">

                    <button class="action-btn"
                        title="View Invoice"
                        data-action="view"
                        data-id="${invoice.id}">
                        <i class="fa-solid fa-eye"></i>
                    </button>

                    <button class="action-btn"
                        title="Edit Invoice"
                        data-action="edit"
                        data-id="${invoice.id}">
                        <i class="fa-solid fa-pen"></i>
                    </button>

                    <button class="action-btn delete"
                        title="Delete Invoice"
                        data-action="delete"
                        data-id="${invoice.id}">
                        <i class="fa-solid fa-trash"></i>
                    </button>

                </div>
            </td>
        `;

        tableBody.appendChild(row);
    });

    $("emptyState").style.display =
        filtered.length === 0 ? "block" : "none";

    $("recordCount").textContent =
        `Showing ${filtered.length} of ${invoices.length} invoices`;

    updateStatistics();
}

// ESCAPE USER INPUT
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

// OPEN CREATE MODAL
function openCreateModal() {
    invoiceForm.reset();

    $("editInvoiceId").value = "";

    $("modalTitle").textContent = "Create New Invoice";

    $("invoiceNumber").value =
        "INV-" + new Date().getFullYear() + "-" +
        String(Date.now()).slice(-5);

    $("discount").value = 0;

    $("calculatedTotal").textContent = formatMoney(0);

    invoiceModal.classList.add("show");
}

// CLOSE CREATE MODAL
function closeCreateModal() {
    invoiceModal.classList.remove("show");
}

// CALCULATE TOTAL
function calculateTotal() {
    const charge = Number($("testCharge").value) || 0;

    const discount = Number($("discount").value) || 0;

    const total = charge - discount;

    $("calculatedTotal").textContent =
        formatMoney(Math.max(total, 0));
}

$("testCharge").addEventListener("input", calculateTotal);

$("discount").addEventListener("input", calculateTotal);

// CREATE OR UPDATE INVOICE
invoiceForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const id = $("editInvoiceId").value;

    const invoiceNumber = $("invoiceNumber").value.trim();

    const patientName = $("patientName").value.trim();

    const testName = $("testName").value.trim();

    const testCharge = Number($("testCharge").value);

    const discount = Number($("discount").value) || 0;

    const paymentMethod = $("paymentMethod").value;

    const paymentStatus = $("paymentStatus").value;

    if (!invoiceNumber || !patientName || !testName) {
        alert("Please complete all required fields.");
        return;
    }

    if (
        !Number.isFinite(testCharge) ||
        !Number.isFinite(discount) ||
        testCharge < 0 ||
        discount < 0 ||
        discount > testCharge
    ) {
        alert("Please enter a valid charge and discount.");
        return;
    }

    const duplicate = invoices.some(invoice =>
        invoice.invoiceNumber.toLowerCase() ===
        invoiceNumber.toLowerCase() &&
        String(invoice.id) !== id
    );

    if (duplicate) {
        alert("This invoice number already exists.");
        return;
    }

    const invoiceData = {
        id: id ? Number(id) : Date.now(),

        invoiceNumber,

        patientName,

        testName,

        testCharge,

        discount,

        totalAmount: testCharge - discount,

        paymentMethod,

        paymentStatus,

        date: id
            ? invoices.find(invoice => invoice.id === Number(id)).date
            : new Date().toISOString().split("T")[0]
    };

    if (id) {
        invoices = invoices.map(invoice =>
            invoice.id === Number(id)
                ? invoiceData
                : invoice
        );

        alert("Invoice updated successfully!");

    } else {
        invoices.unshift(invoiceData);

        alert("Invoice created successfully!");
    }

    saveInvoices();

    closeCreateModal();

    renderInvoices();
});

// EDIT INVOICE
function editInvoice(id) {

    const invoice = invoices.find(
        item => item.id === Number(id)
    );

    if (!invoice) return;

    $("editInvoiceId").value = invoice.id;

    $("invoiceNumber").value = invoice.invoiceNumber;

    $("patientName").value = invoice.patientName;

    $("testName").value = invoice.testName;

    $("testCharge").value = invoice.testCharge;

    $("discount").value = invoice.discount;

    $("paymentMethod").value = invoice.paymentMethod;

    $("paymentStatus").value = invoice.paymentStatus;

    $("modalTitle").textContent = "Edit Invoice";

    calculateTotal();

    invoiceModal.classList.add("show");
}

// DELETE INVOICE
function deleteInvoice(id) {

    const invoice = invoices.find(
        item => item.id === Number(id)
    );

    if (!invoice) return;

    if (!confirm(
        `Delete invoice ${invoice.invoiceNumber}?`
    )) return;

    invoices = invoices.filter(
        item => item.id !== Number(id)
    );

    saveInvoices();

    renderInvoices();
}

// VIEW INVOICE
function viewInvoice(id) {

    const invoice = invoices.find(
        item => item.id === Number(id)
    );

    if (!invoice) return;

    selectedInvoice = invoice;

    $("invoiceDetails").innerHTML = `

        <div class="detail-list">

            <div class="detail-item">
                <span>Invoice Number</span>
                <strong>${escapeHTML(invoice.invoiceNumber)}</strong>
            </div>

            <div class="detail-item">
                <span>Invoice Date</span>
                <strong>${formatDate(invoice.date)}</strong>
            </div>

            <div class="detail-item">
                <span>Patient Name</span>
                <strong>${escapeHTML(invoice.patientName)}</strong>
            </div>

            <div class="detail-item">
                <span>Test Name</span>
                <strong>${escapeHTML(invoice.testName)}</strong>
            </div>

            <div class="detail-item">
                <span>Payment Method</span>
                <strong>${getPaymentMethod(invoice.paymentMethod)}</strong>
            </div>

            <div class="detail-item">
                <span>Payment Status</span>
                <strong>${escapeHTML(invoice.paymentStatus.toUpperCase())}</strong>
            </div>

            <div class="detail-item">
                <span>Test Charge</span>
                <strong>${formatMoney(invoice.testCharge)}</strong>
            </div>

            <div class="detail-item">
                <span>Discount</span>
                <strong>${formatMoney(invoice.discount)}</strong>
            </div>

        </div>

        <div class="detail-total">
            <span>Total Amount</span>
            <span>${formatMoney(invoice.totalAmount)}</span>
        </div>
    `;

    detailsModal.classList.add("show");
}

// TABLE ACTIONS
tableBody.addEventListener("click", function(event) {

    const button = event.target.closest("[data-action]");

    if (!button) return;

    const id = Number(button.dataset.id);

    const action = button.dataset.action;

    if (action === "view") viewInvoice(id);

    if (action === "edit") editInvoice(id);

    if (action === "delete") deleteInvoice(id);
});

// SEARCH AND FILTERS
$("invoiceSearch").addEventListener("input", renderInvoices);

$("statusFilter").addEventListener("change", renderInvoices);

$("methodFilter").addEventListener("change", renderInvoices);

$("topSearch").addEventListener("input", function() {

    $("invoiceSearch").value = this.value;

    renderInvoices();
});

// CSV EXPORT
$("exportBtn").addEventListener("click", function() {

    const headers = [
        "Invoice Number",
        "Patient",
        "Test",
        "Date",
        "Charge",
        "Discount",
        "Total",
        "Method",
        "Status"
    ];

    const rows = invoices.map(invoice => [
        invoice.invoiceNumber,
        invoice.patientName,
        invoice.testName,
        invoice.date,
        invoice.testCharge,
        invoice.discount,
        invoice.totalAmount,
        getPaymentMethod(invoice.paymentMethod),
        invoice.paymentStatus
    ]);

    const csv = [headers, ...rows]
        .map(row =>
            row.map(value =>
                `"${String(value).replace(/"/g, '""')}"`
            ).join(",")
        )
        .join("\n");

    const blob = new Blob(
        ["\uFEFF" + csv],
        { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download = "SmartPath_Billing_Records.csv";

    link.click();

    URL.revokeObjectURL(url);
});

// MODAL BUTTONS
$("addInvoiceBtn").addEventListener("click", openCreateModal);

$("closeModal").addEventListener("click", closeCreateModal);

$("cancelModal").addEventListener("click", closeCreateModal);

$("closeDetails").addEventListener("click", () => {
    detailsModal.classList.remove("show");
});

$("closeDetailsBottom").addEventListener("click", () => {
    detailsModal.classList.remove("show");
});

// PRINT INVOICE
$("printInvoice").addEventListener("click", function() {

    if (!selectedInvoice) return;

    window.print();
});

// CLOSE MODAL BY OUTSIDE CLICK
[invoiceModal, detailsModal].forEach(modal => {

    modal.addEventListener("click", function(event) {

        if (event.target === modal) {
            modal.classList.remove("show");
        }

    });

});

// MOBILE SIDEBAR
$("menuToggle").addEventListener("click", function() {
    $("sidebar").classList.toggle("show");
});

// CURRENT INITIAL RENDER
renderInvoices();