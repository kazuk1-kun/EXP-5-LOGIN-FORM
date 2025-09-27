document.getElementById("registrationForm").addEventListener("submit", function (e) {
  e.preventDefault();
  let isValid = true;

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const confirmPassword = document.getElementById("confirmPassword").value.trim();
  const message = document.getElementById("message").value.trim();

  const nameError = document.querySelector("#name + .error");
  const emailError = document.querySelector("#email + .error");
  const passwordError = document.querySelector("#password + .error");
  const confirmPasswordError = document.querySelector("#confirmPassword + .error");
  const messageError = document.querySelector("#message + .error");

  [nameError, emailError, passwordError, confirmPasswordError, messageError].forEach(err => err.textContent = "");

  if (name === "") {
    nameError.textContent = "Name is required";
    isValid = false;
  }

  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (email === "") {
    emailError.textContent = "Email is required";
    isValid = false;
  } else if (!emailPattern.test(email)) {
    emailError.textContent = "Invalid email format";
    isValid = false;
  }

  if (password === "") {
    passwordError.textContent = "Password is required";
    isValid = false;
  } else if (password.length < 6) {
    passwordError.textContent = "Password must be at least 6 characters";
    isValid = false;
  }

  if (confirmPassword === "") {
    confirmPasswordError.textContent = "Please confirm your password";
    isValid = false;
  } else if (password !== confirmPassword) {
    confirmPasswordError.textContent = "Passwords do not match";
    isValid = false;
  }

  if (message === "") {
    messageError.textContent = "Message cannot be empty";
    isValid = false;
  }

  if (isValid) {
    alert("Form submitted successfully!");
    document.getElementById("registrationForm").reset();
  }
});
