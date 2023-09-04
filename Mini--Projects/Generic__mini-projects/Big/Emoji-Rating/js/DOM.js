import { getDomElement } from "./utils.js";

export const dom = {
  root: document.documentElement,
  emojis: getDomElement('.rating__emoji', true),
  stars: getDomElement('.rating__star', true),
}