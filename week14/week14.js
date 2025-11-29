const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPw = document.getElementById("confirm");

document.getElementById("regForm").addEventListener("submit", (e) => {
  e.preventDefault();

  document.querySelectorAll(".err").forEach(e => e.textContent = "");

  let ok = true;

  if (!email.value.includes("@")) {
    emailErr.textContent = "Invalid email.";
    ok = false;
  }

  if (password.value.length < 8) {
    passErr.textContent = "Password must be at least 8 chars.";
    ok = false;
  }

  if (password.value !== confirmPw.value) {
    confirmErr.textContent = "Passwords do not match.";
    ok = false;
  }

  if (ok) {
    alert("Register success!");
  }
});
