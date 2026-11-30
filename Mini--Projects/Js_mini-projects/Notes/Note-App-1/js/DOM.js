import { getDomElement } from "./utils.js";

export const dom = {
  root: document.documentElement,
  notes: getDomElement(".notes"),
  noteAdd: getDomElement(".note--add"),
};
