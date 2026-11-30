import { getDomElement } from "./utils.js";

export const dom = {
  root: document.documentElement,
  main: getDomElement("#main"),

  addUserBtn: getDomElement("#add-user"),
  doubleBtn: getDomElement("#double"),
  showMillionairesBtn: getDomElement("#show-millionaires"),
  sortBtn: getDomElement("#sort"),
  calculateWealthBtn: getDomElement("#calculate-wealth"),
};
