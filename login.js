
// ===============================
// STAFF CHAT LOGIN
// Version 1.1 - Crystal Glass
// ===============================

const loginForm = document.getElementById("loginForm");
const username = document.getElementById("username");
const password = document.getElementById("password");
const remember = document.getElementById("remember");
const errorMessage = document.getElementById("errorMessage");
const togglePassword = document.getElementById("togglePassword");


// ===============================
// BACKGROUND IMAGE SLIDESHOW
// ===============================

const background = document.querySelector(".background");

const images = [
    "images/bg1.png",
    "images/bg2.png",
    "images/bg3.png",
    "images/bg4.png"
];

let currentImage = 0;

function changeBackground() {

    if (!background) return;

    // Fade out
    background.style.opacity = "0";

    setTimeout(() => {

        background.style.backgroundImage =
            `url('${images[currentImage]}')`;

        // Fade in
        background.style.opacity = "1";

        currentImage =
            (currentImage + 1) % images.length;

    }, 1000);

}

// First background
changeBackground();

// Repeat slideshow every 6 seconds
setInterval(changeBackground, 6000);


// ===============================
// SHOW / HIDE PASSWORD
// ===============================

togglePassword.addEventListener("click", () => {

    if (password.type === "password") {

        password.type = "text";
        togglePassword.innerHTML = "🙈";

    } else {

        password.type = "password";
        togglePassword.innerHTML = "👁";

    }

});


// ===============================
// REMEMBER USERNAME
// ===============================

window.onload = () => {

    const savedUser = localStorage.getItem("staff_username");

    if (savedUser) {

        username.value = savedUser;
        remember.checked = true;

    }

};


// ===============================
// LOGIN
// ===============================

loginForm.addEventListener("submit", function (e) {

    e.preventDefault();

    errorMessage.innerHTML = "";

    const user = username.value.trim();
    const pass = password.value.trim();

    if (user === "") {

        errorMessage.innerHTML = "Please enter username";
        username.focus();
        return;

    }

    if (pass === "") {

        errorMessage.innerHTML = "Please enter password";
        password.focus();
        return;

    }


    // Save Username

    if (remember.checked) {

        localStorage.setItem("staff_username", user);

    } else {

        localStorage.removeItem("staff_username");

    }


    // Loading Effect

    const btn = document.querySelector(".login-btn");

    btn.innerHTML = "Logging in...";
    btn.disabled = true;


    setTimeout(() => {

        // Temporary Demo Login

        if (user === "admin" && pass === "123456") {

            localStorage.setItem("loggedIn", "true");

            btn.innerHTML = "Success ✓";

            setTimeout(() => {

                window.location.href = "dashboard.html";

            }, 800);

        } else {

            btn.innerHTML = "LOGIN";
            btn.disabled = false;

            errorMessage.innerHTML =
                "Invalid Username or Password";

        }

    }, 1200);

});


// ===============================
// ENTER KEY
// ===============================

document.addEventListener("keydown", function (e) {

    if (e.key === "Enter") {

        loginForm.requestSubmit();

    }

});
