import { getDomElement } from "./utils.js";

export const dom = {
  root: document.documentElement,
  xValue: getDomElement(".box__value--x"),
  yValue: getDomElement(".box__value--y"),
};
