import "./css/normalize.css";
import "./sass/style.scss";

import "./components/index.js";

// The menus are hover demos; their links lead nowhere.
document.querySelectorAll(".projects-container a").forEach((link) => {
  link.addEventListener("click", (event) => event.preventDefault());
});
