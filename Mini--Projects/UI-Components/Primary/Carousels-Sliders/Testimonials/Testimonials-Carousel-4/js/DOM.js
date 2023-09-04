import { getDomElement } from "./utils.js";

export const dom = {
  root: document.documentElement,
  img: getDomElement('.testimonial__img'),
  para: getDomElement('.testimonial__para'),
  author: getDomElement('.testimonial__author'),
}