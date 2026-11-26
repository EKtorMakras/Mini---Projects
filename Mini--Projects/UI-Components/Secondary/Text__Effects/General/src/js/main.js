import "../css/normalize.css";
import "../sass/style.scss";

import { RevealText3 } from "./revealText3.js";

// Initialize the class and start the animation when the DOM is fully loaded
document.addEventListener("DOMContentLoaded", () => {
  const animation = new RevealText3();
  animation.init();
});
