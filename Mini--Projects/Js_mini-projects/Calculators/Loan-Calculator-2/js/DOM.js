import { getDomElement } from "./utils.js";

export const dom = {
  root: document.documentElement,
  inputs: getDomElement("input", true),
  loanAmount: getDomElement("#loanAmount"),
  interestRate: getDomElement("#interestRate"),
  months: getDomElement("#months"),
  result: getDomElement(".calculator__result"),
};
