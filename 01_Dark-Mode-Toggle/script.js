const btn = document.getElementById("toggleButton");

btn.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    btn.textContent = "Enabled dark mode";
  } else {
    btn.textContent = "Enabled light mode";
  }
});