import { dom } from './DOM.js';
import { baseUrl, apiKey } from './data.js';


// ==================== Variables ==================== //
let firstValue;
let secondValue;
let worthFirstValue;
let worthSecondValue;
let rate;


// ==================== Init ==================== //
document.addEventListener('DOMContentLoaded', initApp());

function initApp() { 
  loadEventListeners();
  updateRate();
}


// ==================== Listeners ==================== //
function loadEventListeners() {
  dom.currencyFirst.addEventListener('input', updateRate);
  dom.currencySecond.addEventListener('input', updateRate);
  dom.worthFirst.addEventListener('input', updateRate);
}


// ==================== Update ==================== //
async function updateRate() {
  firstValue = dom.currencyFirst.value;
  secondValue = dom.currencySecond.value;
  worthFirstValue = dom.worthFirst.value;

  const url = `${baseUrl}/${apiKey}/latest/${firstValue}`;
  
  try {
   const response = await fetch(url);
   const data = await response.json();

    rate = data.conversion_rates[ secondValue ];
    worthSecondValue = (Number(worthFirstValue) * rate).toFixed(2);
   
   displayResult();
  }

  catch (err) {
    console.log(err);
  }
}


// ==================== Display ==================== //
function displayResult() { 
  dom.worthSecond.value = worthSecondValue;
  dom.result.textContent = `${worthFirstValue} ${firstValue} = ${worthSecondValue} ${secondValue}`
}