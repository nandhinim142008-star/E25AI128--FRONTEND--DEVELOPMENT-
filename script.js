function validateLogin() {

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if (username === "Nandhini142008" && password === "12345") {

        document.getElementById("message").innerHTML =
            "Login Successful! Welcome Student.";

        document.getElementById("message").style.color = "pink";

    } else {

        document.getElementById("message").innerHTML =
            "Invalid Username or Password.";

        document.getElementById("message").style.color = "red";
    }

    return false;
}

