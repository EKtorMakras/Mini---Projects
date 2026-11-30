import { getDomElement } from "./utils.js";

export const dom = {
  root: document.documentElement,
  currencyFirst: getDomElement("#currency-first"),
  worthFirst: getDomElement("#worth-first"),
  currencySecond: getDomElement("#currency-second"),
  worthSecond: getDomElement("#worth-second"),
  result: getDomElement("#result"),
};
