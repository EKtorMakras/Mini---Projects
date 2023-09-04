import { getDomElement } from "./utils.js";

export const dom = {
  root: document.documentElement,
  prevBtn: getDomElement('#btn-prev'),
  nextBtn: getDomElement('#btn-next'),
  steps: getDomElement('.progress__step', true),
  front: getDomElement('.progress__bar--front'),
}