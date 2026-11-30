import "./sass/style.scss";

import "./components/index.js";

// The forms are visual demos; submitting them must not reload the page.
document.querySelectorAll("form").forEach((form) => {
  form.addEventListener("submit", (event) => event.preventDefault());
});
