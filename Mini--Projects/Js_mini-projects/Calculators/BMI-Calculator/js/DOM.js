import { getDomElement } from "./utils.js";

export const dom = {
  root: document.documentElement,
  inputHeight: getDomElement("#input-height"),
  inputWeight: getDomElement("#input-weight"),
  calculateBtn: getDomElement(".bmi__btn"),
  result: getDomElement(".bmi__result"),
  resultNumber: getDomElement(".bmi__result-number span"),
  resultText: getDomElement(".bmi__result-text span"),
};
