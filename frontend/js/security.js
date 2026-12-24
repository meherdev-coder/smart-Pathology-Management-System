const STORAGE_KEY = "smartpath_security_users";
const ACTIVITY_KEY = "smartpath_security_activity";

const defaultUsers = [
    {
        id: 1,
        name: "System Administrator",
        email: "admin@smartpath.com",
        role: "Admin",
        status: "Active"
    },
    {
        id: 2,
        name: "Dr. Rahman",
        email: "rahman@smartpath.com",
        role: "Doctor",
        status: "Active"
    },
    {
        id: 3,
        name: "Lab Staff",
        email: "staff@smartpath.com",
        role: "Staff",
        status: "Active"
    },
    {
        id: 4,
        name: "Reception Desk",
        email: "reception@smartpath.com",
        role: "Receptionist",
        status: "Restricted"
    }
];

const defaultActivities = [
    {
        user: "System Administrator",
        activity: "Login",
        date: new Date().toLocaleString(),
        status: "Successful"
    },
    {
        user: "Dr. Rahman",
        activity: "Account Access",
        date: new Date().toLocaleString(),
        status: "Successful"
    },
    {
        user: "Lab Staff",
        activity: "Login",
        date: new Date().toLocaleString(),
        status: "Successful"
    }
];

let users = JSON.parse(localStorage.getItem(STORAGE_KEY)) || defaultUsers;
let activities = JSON.parse(localStorage.getItem(ACTIVITY_KEY)) || defaultActivities;


// Save Data

function saveUsers() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
}

function saveActivities() {
    localStorage.setItem(ACTIVITY_KEY, JSON.stringify(activities));
}


// Statistics

function updateStatistics() {
    document.getElementById("totalUsers").textContent = users.length;

    document.getElementById("activeUsers").textContent =
        users.filter(user => user.status === "Active").length;

    document.getElementById("restrictedUsers").textContent =
        users.filter(user => user.status === "Restricted").length;
}


// Render User Table

function renderUsers() {
    const table = document.getElementById("userTable");

    const search = document.getElementById("searchUser")
        .value.toLowerCase();

    const role = document.getElementById("roleFilter").value;
    const status = document.getElementById("statusFilter").value;

    const filteredUsers = users.filter(user => {
        const matchesSearch =
            user.name.toLowerCase().includes(search) ||
            user.email.toLowerCase().includes(search);

        const matchesRole = role === "all" || user.role === role;
        const matchesStatus = status === "all" || user.status === status;

        return matchesSearch && matchesRole && matchesStatus;
    });

    if (filteredUsers.length === 0) {
        table.innerHTML = `
            <tr>
                <td colspan="5" class="empty-row">
                    No users found.
                </td>
            </tr>
        `;

        return;
    }

    table.innerHTML = filteredUsers.map(user => `
        <tr>
            <td><strong>${escapeHTML(user.name)}</strong></td>
            <td>${escapeHTML(user.email)}</td>
            <td>${escapeHTML(user.role)}</td>
            <td>
                <span class="status ${user.status.toLowerCase()}">
                    ${escapeHTML(user.status)}
                </span>
            </td>
            <td>
                <button class="action-btn"
                    onclick="toggleUserStatus(${user.id})">
                    ${user.status === "Active" ? "Restrict" : "Activate"}
                </button>
            </td>
        </tr>
    `).join("");

    updateStatistics();
}


// Escape HTML

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}


// Add User Modal

const modal = document.getElementById("userModal");

document.getElementById("addUserBtn").addEventListener("click", () => {
    document.getElementById("userForm").reset();
    modal.classList.add("show");
});

function closeModal() {
    modal.classList.remove("show");
}

document.getElementById("closeModal").addEventListener("click", closeModal);

document.getElementById("cancelModal").addEventListener("click", closeModal);


// Add New User

document.getElementById("userForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("userName").value.trim();
    const email = document.getElementById("userEmail").value.trim().toLowerCase();
    const role = document.getElementById("userRole").value;
    const status = document.getElementById("userStatus").value;

    if (users.some(user => user.email.toLowerCase() === email)) {
        alert("This email address already exists.");
        return;
    }

    const newUser = {
        id: Date.now(),
        name,
        email,
        role,
        status
    };

    users.push(newUser);

    saveUsers();

    addActivity(name, "User Created", "Successful");

    renderUsers();
    closeModal();

    alert("User added successfully!");
});


// Activate / Restrict User

function toggleUserStatus(id) {
    const user = users.find(user => user.id === id);

    if (!user) return;

    if (user.role === "Admin" && user.status === "Active") {
        const activeAdmins = users.filter(
            u => u.role === "Admin" && u.status === "Active"
        );

        if (activeAdmins.length <= 1) {
            alert("The last active administrator cannot be restricted.");
            return;
        }
    }

    const newStatus =
        user.status === "Active" ? "Restricted" : "Active";

    const confirmed = confirm(
        `Are you sure you want to ${newStatus.toLowerCase()} ${user.name}?`
    );

    if (!confirmed) return;

    user.status = newStatus;

    saveUsers();

    addActivity(
        user.name,
        newStatus === "Active" ? "Account Activated" : "Account Restricted",
        "Successful"
    );

    renderUsers();
}


// Search and Filters

document.getElementById("searchUser")
    .addEventListener("input", renderUsers);

document.getElementById("roleFilter")
    .addEventListener("change", renderUsers);

document.getElementById("statusFilter")
    .addEventListener("change", renderUsers);


// Activity Management

function addActivity(user, activity, status) {
    activities.unshift({
        user,
        activity,
        date: new Date().toLocaleString(),
        status
    });

    activities = activities.slice(0, 50);

    saveActivities();
    renderActivities();
}


function renderActivities() {
    const table = document.getElementById("activityTable");

    if (activities.length === 0) {
        table.innerHTML = `
            <tr>
                <td colspan="4" class="empty-row">
                    No activity records found.
                </td>
            </tr>
        `;

        return;
    }

    table.innerHTML = activities.map(activity => `
        <tr>
            <td><strong>${escapeHTML(activity.user)}</strong></td>
            <td>${escapeHTML(activity.activity)}</td>
            <td>${escapeHTML(activity.date)}</td>
            <td>
                <span class="status active">
                    ${escapeHTML(activity.status)}
                </span>
            </td>
        </tr>
    `).join("");
}


// Clear Activity

document.getElementById("clearActivityBtn")
    .addEventListener("click", function() {

        const confirmed = confirm(
            "Are you sure you want to clear all activity records?"
        );

        if (!confirmed) return;

        activities = [];

        saveActivities();
        renderActivities();
    });


// Initial Load

saveUsers();
saveActivities();

renderUsers();
renderActivities();
updateStatistics();