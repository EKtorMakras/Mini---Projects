import { getDomElement } from "./utils.js";

export const dom = {
  root: document.documentElement,
  newYear: getDomElement("#new-year"),
  days: getDomElement("#days .number"),
  hours: getDomElement("#hours .number"),
  minutes: getDomElement("#minutes .number"),
  seconds: getDomElement("#seconds .number"),
};
