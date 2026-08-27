const form = document.getElementById("signup-form");
const passwordField = document.getElementById("password-field");
const emailField = document.getElementById("email-field");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const data = {
        type: "Login",
        email: email,
        password: password
    }

    const xhr = new XMLHttpRequest();
    xhr.open("POST", API_URL, true);
    xhr.setRequestHeader("Content-Type", "application/json");

    xhr.onload = () => {
        const response = JSON.parse(xhr.responseText);

        if (xhr.status === 200) {
            console.log(JSON.stringify(response));
            localStorage.setItem("apikey", response.data.apikey);
            window.location.href = 'index.php';  
        }
        if (xhr.status === 401) {
            alert("Failed to login: " + response.data);
        }
    }

    xhr.onerror = () => {
        alert("Failed to login!");
    }

    xhr.send(JSON.stringify(data));
});