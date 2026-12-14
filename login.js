
function login(event) {

    event.preventDefault();

    let email = document.getElementById("email").value;

    let password = document.getElementById("password").value;

    let role = document.getElementById("role").value;

    if (email.trim() !== "" && password.trim() !== "") {

        if (role === "admin") {

            window.location.href = "admin.html";

        }
        else if (role === "user") {

            window.location.href = "user.html";

        }

    }
    else {

        document.getElementById("message").innerHTML =
            "Please enter email and password";

    }

}
