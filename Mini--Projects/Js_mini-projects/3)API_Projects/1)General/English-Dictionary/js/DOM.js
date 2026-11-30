import { getDomElement } from "./utils.js";

export const dom = {
  root: document.documentElement,

  inputEl: getDomElement(".dictionary__input"),
  infoText: getDomElement(".dictionary__info"),

  meaningContainer: getDomElement(".dictionary__meaning-container"),
  meaningTitle: getDomElement(".dictionary__meaning-title span"),
  meaningDesc: getDomElement(".dictionary__meaning-desc span"),

  loader: getDomElement(".dictionary__meaning-loader"),
  error: getDomElement(".dictionary__meaning-error"),

  audio: getDomElement(".dictionary__meaning-audio"),
};
