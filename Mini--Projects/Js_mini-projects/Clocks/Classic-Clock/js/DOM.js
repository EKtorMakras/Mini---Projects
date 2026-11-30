import { getDomElement } from "./utils.js";

export const dom = {
  root: document.documentElement,
  hour: getDomElement(".clock__arrow--hour"),
  minute: getDomElement(".clock__arrow--minute"),
  second: getDomElement(".clock__arrow--second"),
};
