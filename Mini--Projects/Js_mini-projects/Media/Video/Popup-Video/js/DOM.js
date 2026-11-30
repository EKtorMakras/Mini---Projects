import { getDomElement } from "./utils.js";

export const dom = {
  root: document.documentElement,
  btn: getDomElement(".project__btn"),
  popup: getDomElement(".popup"),
  video: getDomElement(".popup__video"),
  closeIcon: getDomElement(".popup__close-icon"),
};
