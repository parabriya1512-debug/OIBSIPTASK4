function register() {
    let user = document.getElementById("regUser").value;
    let pass = document.getElementById("regPass").value;

    if (user === "" || pass === "") {
        alert("Please fill all fields");
        return;
    }

    localStorage.setItem(user, pass);
    alert("Account created successfully!");
    window.location.href = "index.html";
}

function login() {
    let user = document.getElementById("loginUser").value;
    let pass = document.getElementById("loginPass").value;

    let storedPass = localStorage.getItem(user);

    if (storedPass === pass) {
        sessionStorage.setItem("loggedUser", user);
        showDashboard();
    } else {
        alert("Invalid credentials");
    }
}

function showDashboard() {
    let user = sessionStorage.getItem("loggedUser");

    if (user) {
        document.getElementById("loginBox").classList.add("hidden");
        document.getElementById("dashboard").classList.remove("hidden");
        document.getElementById("welcome").innerText =
            "Welcome, " + user + " 🌸";
    }
}

function logout() {
    sessionStorage.removeItem("loggedUser");
    location.reload();
}

showDashboard();
