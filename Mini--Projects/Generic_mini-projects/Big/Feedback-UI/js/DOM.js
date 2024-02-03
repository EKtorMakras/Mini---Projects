import { getDomElement } from "./utils.js";

export const dom = {
  root: document.documentElement,
  feedback: getDomElement('.feedback'),
  ratings: getDomElement('.feedback__rating', true),
  btn: getDomElement('.feedback__btn'),
}