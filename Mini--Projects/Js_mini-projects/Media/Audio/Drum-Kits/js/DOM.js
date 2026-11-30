import { getDomElement } from "./utils.js";

export const dom = {
  root: document.documentElement,
  drumkits: getDomElement(".drumkits"),
  btnsWrapper: getDomElement(".drumkits__btns"),
};
