const form = document.getElementById("signupForm");
const email = document.getElementById("email");
const password = document.getElementById("password");
const error = document.getElementById("error");

form.addEventListener("submit", function (e) {
  e.preventDefault(); // Prevent page reload

  const emailValue = email.value.trim();
  const passwordValue = password.value.trim();

  // Email validation
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

  if (!emailPattern.test(emailValue)) {
    error.textContent = "Please enter a valid email.";
    return;
  }

  // Password length check
  if (passwordValue.length < 6) {
    error.textContent = "Password must be at least 6 characters.";
    return;
  }

  // If all good
  error.textContent = "";
  alert("Form submitted successfully!");
  // form.submit(); // Use this if you're actually sending data
});