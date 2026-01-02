

// OPEN LOGIN POPUP
function openLoginPopup() {
    document.getElementById("loginPopup").style.display = "flex";
    document.getElementById("signupPopup").style.display = "none";
}

// CLOSE LOGIN POPUP
function closeLoginPopup() {
    document.getElementById("loginPopup").style.display = "none";
}

// OPEN SIGNUP POPUP
function openSignupPopup() {
    document.getElementById("signupPopup").style.display = "flex";
    document.getElementById("loginPopup").style.display = "none";
}

// CLOSE SIGNUP POPUP
function closeSignupPopup() {
    document.getElementById("signupPopup").style.display = "none";
}

// SWITCH: LOGIN → SIGNUP
document.querySelector(".create-account-button").addEventListener("click", () => {
    openSignupPopup();
});

// SWITCH: SIGNUP → LOGIN
function switchToLogin() {
    openLoginPopup();
}



// ------------------------
// AUTO LOGIN POPUP FOR NEW USERS
// ------------------------

// This function is already in your code (for opening popup)
function openLoginPopup() {
    document.getElementById("loginPopup").style.display = "flex";
}

// This function is already in your code (for closing popup)
function closeLoginPopup() {
    document.getElementById("loginPopup").style.display = "none";
}

// Check login status on page load
window.onload = function () {
    let isLoggedIn = localStorage.getItem("userLoggedIn");

    // If user is not logged in → open login popup automatically
    if (!isLoggedIn) {
        setTimeout(() => {
            openLoginPopup();
        }, 800); // popup delay 800ms for smooth feel
    }
};

document.getElementById("loginOtpForm").addEventListener("submit", function (e) {
    e.preventDefault();

    // If OTP correct → mark user as logged in
    localStorage.setItem("userLoggedIn", "true");

    alert("Login Successful!");
    closeLoginPopup();
});
