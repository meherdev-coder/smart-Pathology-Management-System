
const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

togglePassword.addEventListener("click", function () {

    const isHidden = passwordInput.type === "password";

    passwordInput.type = isHidden ? "text" : "password";

    togglePassword.textContent = isHidden ? "Hide" : "Show";

});


// Login Form Demo

const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");

loginForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = passwordInput.value;

    if (!email || !password) {
        message.textContent = "Please fill in all fields.";
        message.style.color = "red";
        return;
    }

    message.textContent =
        "Frontend ready! Django API connection is pending.";

    message.style.color = "#087fbd";

});


// Forgot Password Demo

document.getElementById("forgotPassword")
    .addEventListener("click", function (event) {
        event.preventDefault();
        message.textContent = "Password recovery will be available soon.";
        message.style.color = "#087fbd";
    });


// Contact Administrator Demo

document.getElementById("contactAdmin")
    .addEventListener("click", function (event) {
        event.preventDefault();
        message.textContent = "Please contact your system administrator.";
        message.style.color = "#087fbd";
    });
