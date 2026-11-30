import { getDomElement } from "./utils.js";

export const dom = {
  root: document.documentElement,
  textarea: getDomElement(".counter__textarea"),
  total: getDomElement(".counter__info-text--total span"),
  remaining: getDomElement(".counter__info-text--remaining span"),
};
