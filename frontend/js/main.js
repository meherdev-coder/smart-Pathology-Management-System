
// ==========================================
// SMARTPATH - LOGIN & AUTHENTICATION
// ==========================================

const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");


// Password Visibility
if (togglePassword && passwordInput) {

    togglePassword.addEventListener("click", function () {

        const isHidden = passwordInput.type === "password";

        passwordInput.type = isHidden ? "text" : "password";

        togglePassword.textContent = isHidden ? "Hide" : "Show";

    });
}


// Login Form
if (loginForm) {

    loginForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const email = document.getElementById("email").value.trim();
        const password = passwordInput.value;

        if (!email || !password) {

            message.textContent = "Please fill in all fields.";
            message.style.color = "red";

            return;
        }

        const submitButton = loginForm.querySelector(
            'button[type="submit"]'
        );

        submitButton.disabled = true;
        submitButton.textContent = "Signing In...";

        message.textContent = "";

        try {

            const data = await apiPost(
                "/accounts/login/",
                {
                    email: email,
                    password: password
                }
            );

            message.textContent = data.message || "Login successful!";
            message.style.color = "green";

            console.log("Logged-in User:", data.user);

            // Redirect to Dashboard
            setTimeout(() => {

                window.location.href = "dashboard.html";

            }, 700);

        } catch (error) {

            message.textContent = error.message;
            message.style.color = "red";

        } finally {

            submitButton.disabled = false;
            submitButton.innerHTML = 'Sign In <span>→</span>';

        }

    });

}


// Forgot Password
const forgotPassword = document.getElementById("forgotPassword");

if (forgotPassword) {

    forgotPassword.addEventListener("click", function (event) {

        event.preventDefault();

        message.textContent =
            "Password recovery will be available soon.";

        message.style.color = "#087fbd";

    });

}


// Contact Administrator
const contactAdmin = document.getElementById("contactAdmin");

if (contactAdmin) {

    contactAdmin.addEventListener("click", function (event) {

        event.preventDefault();

        message.textContent =
            "Please contact your system administrator.";

        message.style.color = "#087fbd";

    });

}
