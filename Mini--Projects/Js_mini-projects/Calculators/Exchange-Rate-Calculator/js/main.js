import { dom } from "./DOM.js";
import { apiKey } from "./data.js";
import { baseUrl } from "./data.js";

//  ================ Init ================ //
document.addEventListener("DOMContentLoaded", initApp);

function initApp() {
  calculate();
  loadEventListeners();
}

//  ================ Listeners ================ //
function loadEventListeners() {
  dom.currencyEl_one.addEventListener("change", calculate);
  dom.amountEl_one.addEventListener("input", calculate);
  dom.currencyEl_two.addEventListener("change", calculate);
  dom.amountEl_two.addEventListener("input", calculate);
  dom.swapBtn.addEventListener("click", swap);
}

//  ================ Calculate ================ //
// Fetch exchange rate and update the dom
function calculate() {
  const currency_one = dom.currencyEl_one.value;
  const currency_two = dom.currencyEl_two.value;

  const url = `${baseUrl}/${apiKey}/latest/${currency_one}`;

  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      const rate = data.conversion_rates[currency_two];
      dom.rate.innerHTML = `1 ${currency_one} = ${rate} ${currency_two}`;
      dom.amountEl_two.value = (dom.amountEl_one.value * rate).toFixed(2);
    });
}

function swap() {
  const temp = dom.currencyEl_one.value;
  dom.currencyEl_one.value = dom.currencyEl_two.value;
  dom.currencyEl_two.value = temp;
  calculate();
}
