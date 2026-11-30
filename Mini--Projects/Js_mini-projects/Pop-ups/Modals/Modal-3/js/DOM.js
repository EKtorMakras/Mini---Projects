import { getDomElement } from "./utils.js";

export const dom = {
  root: document.documentElement,
  project: getDomElement(".project"),
  cta: getDomElement(".project__btn"),
  popup: {
    el: getDomElement(".popup"),
    closeBtn: getDomElement(".popup__close"),
  },
};
