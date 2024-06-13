import { getDomElement } from "./utils.js";

//*****  Dom elements
const themeToggle = getDomElement("#theme-toggle");
console.log(themeToggle);

//*****  Event listeners
document.addEventListener("DOMContentLoaded", initTheme);

themeToggle.addEventListener("click", () => {
  document.body.classList.contains("light-theme")
    ? enableDarkMode()
    : enableLightMode();
});

//*****  Functions
function enableDarkMode() {
  document.body.classList.remove("light-theme");
  document.body.classList.add("dark-theme");
  themeToggle.setAttribute("aria-label", "Switch to light theme");
  localStorage.setItem("theme", "dark");
}

function enableLightMode() {
  document.body.classList.remove("dark-theme");
  document.body.classList.add("light-theme");
  themeToggle.setAttribute("aria-label", "Switch to dark theme");
  localStorage.setItem("theme", "light");
}

function initTheme() {
  const currentTheme = getCurrentTheme();

  if (currentTheme === "light") {
    enableLightMode();
  } else {
    enableDarkMode();
  }
}

function getCurrentTheme() {
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

  let theme = prefersDark ? "dark" : "light";

  localStorage.getItem("theme")
    ? (theme = localStorage.getItem("theme"))
    : null;

  return theme;
}
