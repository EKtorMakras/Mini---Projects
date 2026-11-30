import { getDomElement } from "./utils.js";

export const dom = {
  root: document.documentElement,

  days: getDomElement("#days"),
  hours: getDomElement("#hours"),
  minutes: getDomElement("#minutes"),
  seconds: getDomElement("#seconds"),

  countdown: getDomElement("#countdown"),
  year: getDomElement("#year"),
  loading: getDomElement("#loading"),
};
