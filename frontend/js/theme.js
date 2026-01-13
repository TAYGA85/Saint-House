const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {
  document.documentElement.classList.toggle("dark");
});
