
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



// =====================================
// INFINITE BACKGROUND IMAGE SLIDESHOW
// =====================================


// =====================================
// INFINITE SMOOTH IMAGE SLIDESHOW
// =====================================

const bg1 = document.querySelector(".background-1");
const bg2 = document.querySelector(".background-2");

const images = [
    "images/bg1.png",
    "images/bg2.png",
    "images/bg3.png",
    "images/bg4.png",
    "images/bg5.png",
    "images/bg6.png",
    "images/bg7.png",
    "images/bg8.png",
    "images/bg9.png",
    "images/bg10.png"

];

let currentImage = 0;
let firstLayer = true;

const imageInterval = 2500;

// =====================================
// START SLIDESHOW
// =====================================

function startBackground() {

    if (!bg1 || !bg2) {
        console.error("Background layers not found");
        return;
    }

    bg1.style.backgroundImage = `url("${images[0]}")`;
    bg1.style.opacity = "1";
    bg2.style.opacity = "0";

    currentImage = 0;
    firstLayer = true;

    setTimeout(changeBackground, imageInterval);
}

// =====================================
// CHANGE IMAGE
// =====================================

function changeBackground() {

    // Always go to next image, then back to zero
    currentImage = (currentImage + 1) % images.length;

    const nextImage = images[currentImage];

    const active = firstLayer ? bg2 : bg1;
    const inactive = firstLayer ? bg1 : bg2;

    const img = new Image();

    img.onload = function () {

        active.style.backgroundImage = `url("${nextImage}")`;

        active.style.opacity = "1";
        inactive.style.opacity = "0";

        firstLayer = !firstLayer;

        // Continue forever
        setTimeout(changeBackground, imageInterval);

    };

    img.onerror = function () {

        console.error("Image loading failed:", nextImage);

        // Skip failed image and continue
        setTimeout(changeBackground, 500);

    };

    img.src = nextImage;
}

// =====================================
// START
// =====================================

startBackground();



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
