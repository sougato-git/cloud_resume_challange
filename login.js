
document.getElementById("loginForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;
    let message = document.getElementById("message");

    // Demo login credentials

    if (username === "user" && password === "12345") {

        sessionStorage.setItem("loggedIn", "true");

        message.style.color = "green";
        message.innerHTML = "Login Successful!";

        window.location.href = "Mukul.html";

    } else {

        message.style.color = "red";
        message.innerHTML = "Invalid Username or Password!";

    }

});




const API_URL = "https://2b4vwplq88.execute-api.eu-north-1.amazonaws.com/";

fetch(API_URL)
    .then(response => response.json())
    .then(data => {
        document.getElementById("visitor-count").innerText =
            data.visitor_count;
    })
    .catch(error => {
        console.log("Error:", error);
        document.getElementById("visitor-count").innerText =
            "Unable to load";
    });
