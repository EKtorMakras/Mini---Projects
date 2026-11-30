import { getDomElement } from "./utils.js";

export const dom = {
  root: document.documentElement,

  btn: getDomElement(".anime-card__btn"),
  results: getDomElement(".anime-card__results"),
  img: getDomElement(".anime-card__img img"),
  artist: getDomElement(".anime-card__artist"),
};
