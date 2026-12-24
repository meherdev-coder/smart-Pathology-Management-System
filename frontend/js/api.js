// ==========================================
// SMARTPATH - CENTRAL API CONFIGURATION
// ==========================================

const API_BASE_URL = "http://127.0.0.1:8000/api";


// Get CSRF Token from Browser Cookies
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


// Main API Request Function
async function apiRequest(endpoint, options = {}) {

    const token = localStorage.getItem("access_token");

    const headers = {
        "Content-Type": "application/json",
        ...options.headers
    };

    if (token) {
        headers["Authorization"] = `Bearer ${token}`;
    }

    const csrfToken = getCSRFToken();

    if (csrfToken) {
        headers["X-CSRFToken"] = csrfToken;
    }

    try {
        const response = await fetch(
            `${API_BASE_URL}${endpoint}`,
            {
                ...options,
                headers,
                credentials: "include"
            }
        );

        const contentType = response.headers.get("content-type");

        let data = null;

        if (contentType && contentType.includes("application/json")) {
            data = await response.json();
        } else {
            data = await response.text();
        }

        if (!response.ok) {
            throw new Error(
                data?.detail ||
                data?.message ||
                `API Error: ${response.status}`
            );
        }

        return data;

    } catch (error) {
        console.error("API Request Failed:", error);
        throw error;
    }
}


// GET Request
async function apiGet(endpoint) {
    return apiRequest(endpoint, {
        method: "GET"
    });
}


// POST Request
async function apiPost(endpoint, data) {
    return apiRequest(endpoint, {
        method: "POST",
        body: JSON.stringify(data)
    });
}


// PUT Request
async function apiPut(endpoint, data) {
    return apiRequest(endpoint, {
        method: "PUT",
        body: JSON.stringify(data)
    });
}


// PATCH Request
async function apiPatch(endpoint, data) {
    return apiRequest(endpoint, {
        method: "PATCH",
        body: JSON.stringify(data)
    });
}


// DELETE Request
async function apiDelete(endpoint) {
    return apiRequest(endpoint, {
        method: "DELETE"
    });
}


// Save Authentication Token
function saveAuthToken(token) {
    localStorage.setItem("access_token", token);
}


// Remove Authentication Token
function clearAuthToken() {
    localStorage.removeItem("access_token");
}


// API Configuration Check
console.log("SmartPath API Configuration Loaded");
console.log("API Base URL:", API_BASE_URL);