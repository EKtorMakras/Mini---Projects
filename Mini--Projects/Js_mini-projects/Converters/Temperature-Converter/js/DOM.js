import { getDomElement } from "./utils.js";

export const dom = {
  root: document.documentElement,
  inputs: getDomElement("input", true),
  celsius: getDomElement("#celsius"),
  fahrenheit: getDomElement("#fahrenheit"),
  kelvin: getDomElement("#kelvin"),
};
