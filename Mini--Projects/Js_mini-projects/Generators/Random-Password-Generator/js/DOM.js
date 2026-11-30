import { getDomElement } from "./utils.js";

export const dom = {
  root: document.documentElement,
  input: getDomElement(".generator__input"),
  btn: getDomElement(".generator__btn"),
  copyIcon: getDomElement(".generator__input-icon"),
  alert: getDomElement(".alert"),
};
