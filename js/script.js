
const email = document.getElementById("email");
const password = document.getElementById("passwork");
const emailError = document.getElementById("emailError");
const charNumber = document.getElementById("charNumber");
const specialChar = document.getElementById("speacialChar");
const upperCase = document.getElementById("upperCase");
const open = document.getElementById("open");
const close = document.getElementById("close");
const button = document.getElementById("button");

// Email Validation Start
email.addEventListener("input", () => {
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (pattern.test(email.value)) {
    emailError.innerText = "";
  } else {
    emailError.innerText = "Invalid Email";
    emailError.style.color = "red";
  }
});
// Email Validation End


// Password Validation Start
password.addEventListener("input", () => {
  const value = password.value;

  // Character Length Start
  if (value.length >= 4 && value.length < 8) {
    charNumber.style.color = "green";
  } else {
    charNumber.style.color = "red";
  }
  // Character Length End

  // Special Character Start
  if (/[!@#$%^&*(),.?":{}|<>]/.test(value)) {
    specialChar.style.color = "green";
  } else {
    specialChar.style.color = "red";
  }
  // Special Character End

  // Uppercase Letter Start
  if (/[A-Z]/.test(value)) {
    upperCase.style.color = "green";
  } else {
    upperCase.style.color = "red";
  }
});
  // Uppercase Letter End

// Show Password Start
open.addEventListener("click", () => {
  password.type = "text";
  open.style.display = "none";
  close.style.display = "inline";
});
// Show Password End

// Hide Password Start
close.addEventListener("click", () => {
  password.type = "password";
  close.style.display = "none";
  open.style.display = "inline";
});
// Hide Password End
// Password Validation End

// Login Button Start
button.addEventListener("click", () => {
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value);

  const validLength = password.value.length >= 4 && password.value.length < 8;

  const validSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password.value);

  const validUppercase = /[A-Z]/.test(password.value);

  if (validEmail && validLength && validSpecial && validUppercase) {
    alert("Login Successful!");
    email.value = "";
    password.value = "";
    emailError.innerText = "";
    charNumber.style.color = "";
    specialChar.style.color = "";
    upperCase.style.color = "";

  } else {
    alert("Please fulfill all conditions!");
  }
});
// Login Button End
