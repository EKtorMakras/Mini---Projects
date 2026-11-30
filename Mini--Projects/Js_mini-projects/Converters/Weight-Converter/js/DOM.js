import { getDomElement } from "./utils.js";

export const dom = {
  root: document.documentElement,
  inputs: getDomElement("input", true),
  pounds: getDomElement("#pounds"),
  kg: getDomElement("#kg"),
  result: getDomElement(".converter__result"),
  error: getDomElement(".error"),
};
