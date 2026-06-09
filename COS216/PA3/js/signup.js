const form = document.getElementById("signup-form");
const passwordField = document.getElementById("password-field");
const emailField = document.getElementById("email-field");


form.addEventListener("submit", (e) => {
    e.preventDefault();
    clearErrors();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    var valid = true;

    if (!validateEmail(email)) {
        showError(emailField, "Email format is invalid: (example name@domain.com)");
        valid = false;
    }

    if (!validatePassword(password)) {
        const errors = generatePasswordError(password)
        showError(passwordField, "Password needs: " + errors.join(", "));
        valid = false;
    }

    if (!valid) {
        return;
    }

    const data = getFormData();
    const xhr = new XMLHttpRequest();
    xhr.open("POST", API_URL, true);
    xhr.setRequestHeader("Content-Type", "application/json");

    xhr.onload = () => {
        if (xhr.status === 200) {
            const response = JSON.parse(xhr.responseText);
            alert("Registration successful. The api key is: " + response.data.apikey);
        }
    }

    xhr.onerror = () => {
        alert("Failed to register user!");
    }

    xhr.send(JSON.stringify(data));

});

function validateEmail(email) {
    const regex = /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-.]*)[A-Za-z0-9_'+\-]@([A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,}$/;
    return regex.test(email);
}


function validatePassword(password) {
    const regex =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    return regex.test(password);
}

function showError(field, message) {
    console.log("Error: " + message);
    const error = document.createElement("p");
    error.classList.add("error");
    error.textContent = message;
    field.appendChild(error);
}

function clearErrors() {
    document.querySelectorAll(".error").forEach(e => e.remove());
}

function getFormData() {
    return {
        type: "Register",
        name: document.getElementById("name").value,
        surname: document.getElementById("surname").value,
        email: document.getElementById("email").value,
        password: document.getElementById("password").value,
        user_type: document.getElementById("type").value
    };
}

function generatePasswordError(password) {
    const errors = [];

    if (password.length < 8) {
        errors.push("At least 8 characters");
    }
    if (!/[a-z]/.test(password)) {
        errors.push("one lowercase letter");
    }
    if (!/[A-Z]/.test(password)) {
        errors.push("one uppercase letter");
    }
    if (!/[0-9]/.test(password)) {
        errors.push("one number");
    }
    if (!/[@$!%*?&]/.test(password)) {
        errors.push("one special character (@$!%*?&)");
    }

    return errors;
}
