import { getDomElement } from "./utils.js";

export const dom = {
  root: document.documentElement,
  quoteText: getDomElement(".quoteBox__quote"),
  quoteAuthor: getDomElement(".quoteBox__author"),
  quoteBtn: getDomElement(".quoteBox__btn"),
};
