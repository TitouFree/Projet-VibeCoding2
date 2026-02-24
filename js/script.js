const body = document.body;
const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", () => {
  const isLight = body.classList.toggle("light");
  if (isLight) {
    body.classList.remove("dark");
  } else {
    body.classList.add("dark");
  }
});
