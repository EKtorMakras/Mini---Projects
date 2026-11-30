import { getDomElement } from "./utils.js";

export const dom = {
  root: document.documentElement,
  calculator: getDomElement(".calculator"),
  score: getDomElement(".calculator__score span"),
  timer: getDomElement(".calculator__timer span"),
  difficulty: getDomElement(".calculator__difficulty"),
  form: getDomElement(".calculator__form"),
  answer: getDomElement(".calculator__form-answer"),
  firstNum: getDomElement(".calculator__form-title .first"),
  secondNum: getDomElement(".calculator__form-title .second"),
};
