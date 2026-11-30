import { getDomElement } from "./utils.js";

export const dom = {
  root: document.documentElement,

  video: getDomElement("#video"),
  play: getDomElement("#play"),
  stop: getDomElement("#stop"),
  progress: getDomElement("#progress"),
  timestamp: getDomElement("#timestamp"),
};
