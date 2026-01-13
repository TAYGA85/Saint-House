document.getElementById("registerForm").addEventListener("submit", e => {
  e.preventDefault();

  const username = registerUsername.value;
  const password = registerPassword.value;

  if (password.length < 6) {
    registerError.textContent = "Password must be at least 6 characters";
    registerError.classList.remove("hidden");
    return;
  }

  fetch("http://localhost:3000/api/auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password })
  })
    .then(res => res.json())
    .then(data => {
      if (data.message.includes("success")) {
        window.location.href = "login.html";
      } else {
        registerError.textContent = data.message;
        registerError.classList.remove("hidden");
      }
    });
});
