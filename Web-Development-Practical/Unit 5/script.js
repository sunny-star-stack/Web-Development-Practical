const button = document.getElementById("messageButton");
const message = document.getElementById("message");

button.addEventListener("click", function () {
    message.textContent = "Hello! Thank you for visiting my portfolio.";
});