import { getDomElement } from "./utils.js";

export const dom = {
  root: document.documentElement,

  currencyEl_one: getDomElement('#currency-one'),
  currencyEl_two: getDomElement('#currency-two'),
  
  amountEl_one: getDomElement('#amount-one'),
  amountEl_two: getDomElement('#amount-two'),

  rate: getDomElement('#rate'),
  swapBtn: getDomElement('#swap-btn'),
}