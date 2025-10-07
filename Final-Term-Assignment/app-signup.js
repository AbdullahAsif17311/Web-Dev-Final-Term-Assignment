// app-signup.js

const suForm = document.getElementById("signupForm");
const suMsg = document.getElementById("su-msg");

// ✅ Simple email validation
function validEmail(e) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
}

suForm.addEventListener("submit", (ev) => {
  ev.preventDefault();
  suMsg.textContent = "";
  suMsg.className = "text-sm text-center mt-3 transition-all duration-300";

  const email = document.getElementById("su-email").value.trim().toLowerCase();
  const password = document.getElementById("su-password").value;
  const confirm = document.getElementById("su-confirm").value;

  // 🧠 Validation
  if (!validEmail(email)) {
    suMsg.textContent = "Please enter a valid email address.";
    suMsg.classList.add("text-orange-300");
    return;
  }

  if (password.length < 6) {
    suMsg.textContent = "Password must be at least 6 characters.";
    suMsg.classList.add("text-orange-300");
    return;
  }

  if (password !== confirm) {
    suMsg.textContent = "Passwords do not match.";
    suMsg.classList.add("text-orange-300");
    return;
  }

  // 🧩 Store multiple users in LocalStorage
  const users = JSON.parse(localStorage.getItem("shopverse_users") || "[]");

  if (users.find((u) => u.email === email)) {
    suMsg.textContent = "This email is already registered. Please sign in.";
    suMsg.classList.add("text-yellow-300");
    return;
  }

  users.push({ email, password });
  localStorage.setItem("shopverse_users", JSON.stringify(users));

  // 🎉 Success message
  suMsg.textContent = "✅ Account created successfully! Redirecting to Sign In...";
  suMsg.classList.add("text-teal-200", "font-semibold");

  setTimeout(() => {
    window.location.href = "./SignIn/index.html";
  }, 1200);
});
