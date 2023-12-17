import { getDomElement } from "./utils.js";

export const dom = {
  root: document.documentElement,
  inputs: getDomElement('input', true),
  form: getDomElement('.form'),
  username: getDomElement('#username'),
  email: getDomElement('#email'),
  password: getDomElement('#password'),
  password2: getDomElement('#password2'),
}