//Select elements from the HTML
const message=document.getElementById("message");
const button = document.getElementById("change-button");

// Add a click event to the button
button.addEventListener("click", () => {
  message.textContent = "The text has been changed using JavaScript.";
  message.style.color = "blue";
});
