/********************
 * LOGIN AND REGISTRATION JS
 ********************/

// ------------------------
// Login Form Data & Functions
// ------------------------
let loginFormData = {
    email: "",
    password: "",
    remember: false
};

let loginFormValid = false;

function readLoginForm() {
    loginFormData.email = document.getElementById("email").value.trim();
    loginFormData.password = document.getElementById("password").value.trim();
    loginFormData.remember = document.getElementById("remember") ? document.getElementById("remember").checked : false;
}

function validateLoginForm() {
    loginFormValid = false;
    let mailformat = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;

    if (loginFormData.email.length === 0 || loginFormData.password.length === 0) {
        alert("Please fill in both email and password.");
    } else if (!loginFormData.email.match(mailformat)) {
        alert("Invalid e-mail address. Please enter your e-mail again.");
    } else {
        loginFormValid = true;
    }
}

function loginUser() {
    readLoginForm();
    validateLoginForm();
    if (loginFormValid) {
        let formText = "Login successful for: " + loginFormData.email + "\n";
        formText += loginFormData.remember ? "User chose to be remembered." : "User did not choose to be remembered.";

        console.log(formText);
        createNewParagraph(formText);
    }
}

// ------------------------
// Registration Form Data & Functions
// ------------------------
let regFormData = {
    username: "",
    email: "",
    password: "",
    buyer: false,
    seller: false
};

let regFormValid = false;
let repPassword = "";
let tosCheckBox = false;

function readRegForm() {
    regFormData.username = document.getElementById("name") ? document.getElementById("name").value.trim() : "";
    regFormData.email = document.getElementById("email") ? document.getElementById("email").value.trim() : "";
    regFormData.password = document.getElementById("password") ? document.getElementById("password").value.trim() : "";
    repPassword = document.getElementById("repPassword") ? document.getElementById("repPassword").value.trim() : "";

    regFormData.buyer = document.getElementById("buyer") ? document.getElementById("buyer").checked : false;
    regFormData.seller = document.getElementById("seller") ? document.getElementById("seller").checked : false;

    tosCheckBox = document.getElementById("tos") ? document.getElementById("tos").checked : false;
}

function validateRegForm() {
    regFormValid = false;
    let mailformat = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;

    if (regFormData.username.length === 0 ||
        regFormData.email.length === 0 ||
        regFormData.password.length === 0 ||
        repPassword.length === 0) {
        alert("Please fill in all text fields.");
    } else if (!regFormData.email.match(mailformat)) {
        alert("Invalid e-mail address. Please enter your e-mail again.");
    } else if (regFormData.password.length < 8) {
        alert("Password is too short. Please select another password");
    } else if (regFormData.password !== repPassword) {
        alert("Passwords do not match. Please retry");
    } else if (!regFormData.buyer && !regFormData.seller) {
        alert("Please check at least one checkbox to be a seller or a buyer.");
    } else if (!tosCheckBox) {
        alert("Please agree to the Terms and Conditions, and Privacy Policy.");
    } else {
        regFormValid = true;
    }
}

function submitForm() {
    readRegForm();
    validateRegForm();
    if (regFormValid) {
        let formText = regFormData.username + " registered as:\n";
        formText += regFormData.buyer ? "buyer\n" : "";
        formText += regFormData.seller ? "seller" : "";

        console.log(formText);
        createNewParagraph(formText);
    }
}

// ------------------------
// Shared Function for Displaying Messages
// ------------------------
function createNewParagraph(content) {
    let text = document.createTextNode(content);
    let paragraph = document.createElement("p");
    paragraph.appendChild(text);
    paragraph.style = "white-space: pre;";
    paragraph.id = "hiddenParagraph";

    let element = document.getElementById("hiddenSection");
    let existingParagraph = document.getElementById("hiddenParagraph");
    if (existingParagraph) {
        element.replaceChild(paragraph, existingParagraph);
    } else {
        element.appendChild(paragraph);
    }
}
