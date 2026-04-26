document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    let emailError = document.getElementById("emailError");
    let passwordError = document.getElementById("passwordError");

    emailError.innerHTML = "";
    passwordError.innerHTML = "";

    if (email === "") {
        emailError.innerHTML = "Email is required";

    } else if (!email.includes("@")) {
        emailError.innerHTML = "Enter valid email";
    }
    document.getElementById("email").classList.add("shake");
    document.getElementById("password").classList.add("shake");

    setTimeout(() => {
        document.getElementById("email").classList.remove("shake");
        document.getElementById("password").classList.remove("shake");
    }, 300);


    if (password === "") {
        passwordError.innerHTML = "Password is required";

    } else if (password.length < 6) {
        passwordError.innerHTML = "Password must be at least 6 characters";
    }


    let successMessage = document.getElementById("successMessage");
    successMessage.innerHTML = "";

    if (
        email !== "" &&
        email.includes("@") &&
        password !== "" &&
        password.length >= 6
    ) {
        successMessage.innerHTML = "Login Successful!";
    }

    let button = document.querySelector("button");

    button.innerHTML = "Loading...";

    setTimeout(() => {
        button.innerHTML = "Login";
        successMessage.innerHTML = "Login Successful!";
    }, 2000);
});

document.getElementById("togglePassword").addEventListener("click", function () {
    let password = document.getElementById("password");

    if(password.type === "password"){
        password.type = "text";
    } else {
        password.type = "password";
    }
});