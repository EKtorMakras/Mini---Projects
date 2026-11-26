import { getDomElement } from "./utils.js";

export const dom = {
  root: document.documentElement,

  themeToggleBtn: getDomElement(".theme-toggle-btn"),
  sunMoonContainer: getDomElement(".sun-moon-container"),
};
