document.getElementById("loginForm").addEventListener("submit", e => {
  e.preventDefault();

  const username = loginUsername.value;
  const password = loginPassword.value;

  fetch("http://localhost:3000/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password })
  })
    .then(res => res.json())
    .then(data => {
      if (data.token) {
        localStorage.setItem("token", data.token);
        window.location.href = "index.html";
      } else {
        loginError.textContent = data.message;
        loginError.classList.remove("hidden");
      }
    });
});
