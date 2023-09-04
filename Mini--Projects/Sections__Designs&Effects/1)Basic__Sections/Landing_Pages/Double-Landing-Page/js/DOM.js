import { getDomElement } from "./utils.js";

export const dom = {
  root: document.documentElement,
  wrapper: getDomElement('.wrapper'),
  leftPart: getDomElement('.part--left'),
  rightPart: getDomElement('.part--right'),
}