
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
// SMOOTH IMAGE CROSSFADE
// ===============================

const bg1 = document.querySelector(".background-1");
const bg2 = document.querySelector(".background-2");

const images = [
    "images/bg1.png",
    "images/bg2.png",
    "images/bg3.png",
    "images/bg4.png"
];

let currentImage = 0;
let firstLayer = true;

const fadeTime = 1500;
const imageInterval = 2500;

// Load image completely before showing
function preloadImage(src) {

    return new Promise((resolve, reject) => {

        const img = new Image();

        img.onload = async () => {

            try {
                if (img.decode) {
                    await img.decode();
                }
            } catch (e) {}

            resolve(src);
        };

        img.onerror = () => reject(src);

        img.src = src;

    });

}

// Show first image
async function startBackground() {

    try {

        await preloadImage(images[0]);

        bg1.style.backgroundImage =
            `url("${images[0]}")`;

        bg1.style.opacity = "1";

        setInterval(changeBackground, imageInterval);

    } catch (error) {

        console.error("Background image failed:", error);

    }

}

// Change image smoothly
async function changeBackground() {

    const nextImage =
        (currentImage + 1) % images.length;

    try {

        // Wait until next image is fully loaded
        await preloadImage(images[nextImage]);

        const active = firstLayer ? bg2 : bg1;
        const inactive = firstLayer ? bg1 : bg2;

        // Set image before fading in
        active.style.backgroundImage =
            `url("${images[nextImage]}")`;

        // Crossfade simultaneously
        active.style.opacity = "1";
        inactive.style.opacity = "0";

        currentImage = nextImage;

        firstLayer = !firstLayer;

    } catch (error) {

        console.error("Image loading failed:", error);

    }

}

// Start slideshow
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
