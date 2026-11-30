import { getDomElement } from "./utils.js";

export const dom = {
  root: document.documentElement,
  emojiBox: getDomElement(".emojiCard__box"),
  emojiDesc: getDomElement(".emojiCard__desc"),
};
