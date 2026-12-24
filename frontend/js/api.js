
// ==========================================
// SMARTPATH - CENTRAL API CONFIGURATION
// SESSION AUTHENTICATION
// ==========================================

const API_BASE_URL = "http://127.0.0.1:8000/api";


// Get CSRF Token
function getCSRFToken() {

    const cookies = document.cookie.split(";");

    for (let cookie of cookies) {

        const [name, ...value] = cookie.trim().split("=");

        if (name === "csrftoken") {
            return decodeURIComponent(value.join("="));
        }
    }

    return "";
}


// Ensure CSRF Cookie Exists
async function ensureCSRFToken() {

    if (getCSRFToken()) {
        return getCSRFToken();
    }

    const response = await fetch(
        `${API_BASE_URL}/accounts/csrf/`,
        {
            method: "GET",
            credentials: "include"
        }
    );

    if (!response.ok) {
        throw new Error("Unable to initialize CSRF protection.");
    }

    return getCSRFToken();
}


// Main API Request
async function apiRequest(endpoint, options = {}) {

    const method = (options.method || "GET").toUpperCase();

    const headers = {
        ...options.headers
    };

    if (options.body && !headers["Content-Type"]) {
        headers["Content-Type"] = "application/json";
    }

    // CSRF for unsafe methods
    if (!["GET", "HEAD", "OPTIONS", "TRACE"].includes(method)) {

        const csrfToken = await ensureCSRFToken();

        if (csrfToken) {
            headers["X-CSRFToken"] = csrfToken;
        }
    }

    try {

        const response = await fetch(
            `${API_BASE_URL}${endpoint}`,
            {
                ...options,
                method,
                headers,
                credentials: "include"
            }
        );

        const contentType = response.headers.get("content-type");

        let data;

        if (contentType && contentType.includes("application/json")) {
            data = await response.json();
        } else {
            data = await response.text();
        }

        if (!response.ok) {

            let errorMessage = `API Error: ${response.status}`;

            if (typeof data === "string" && data) {
                errorMessage = data;
            } else if (data?.error) {
                errorMessage = data.error;
            } else if (data?.detail) {
                errorMessage = data.detail;
            } else if (data && typeof data === "object") {
                errorMessage = Object.entries(data)
                    .map(([key, value]) =>
                        `${key}: ${Array.isArray(value) ? value.join(", ") : value}`
                    )
                    .join(" | ");
            }

            throw new Error(errorMessage);
        }

        return data;

    } catch (error) {

        console.error("SmartPath API Error:", error);

        throw error;
    }
}


// GET
async function apiGet(endpoint) {

    return apiRequest(endpoint, {
        method: "GET"
    });
}


// POST
async function apiPost(endpoint, data) {

    return apiRequest(endpoint, {
        method: "POST",
        body: JSON.stringify(data)
    });
}


// PUT
async function apiPut(endpoint, data) {

    return apiRequest(endpoint, {
        method: "PUT",
        body: JSON.stringify(data)
    });
}


// PATCH
async function apiPatch(endpoint, data) {

    return apiRequest(endpoint, {
        method: "PATCH",
        body: JSON.stringify(data)
    });
}


// DELETE
async function apiDelete(endpoint) {

    return apiRequest(endpoint, {
        method: "DELETE"
    });
}


// Get Logged-in User
async function getCurrentUser() {

    return apiGet("/accounts/profile/");
}


// Logout
async function logoutUser() {

    const result = await apiPost("/accounts/logout/", {});

    return result;
}


// Legacy Token Cleanup
function clearAuthToken() {
    localStorage.removeItem("access_token");
}


console.log("SmartPath API Configuration Loaded");
console.log("API Base URL:", API_BASE_URL);
console.log("Authentication: Django Session");
