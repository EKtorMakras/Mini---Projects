import { getDomElement } from "./utils.js";

export const dom = {
  root: document.documentElement,

  input: getDomElement("#project-input"),

  InputErrorMessage: getDomElement("#input-error-message"),
  btn: getDomElement("#project-btn"),
  btnText: getDomElement(".project__btn--text"),
  btnLoader: getDomElement(".project__btn--loader"),
  gallery: getDomElement("#project-gallery"),
};
