import { dom } from './DOM.js';



//  ================ Variables ================ //
let poundsValue;
let kgValue;
let timeout;


//  ================ Init ================ //
document.addEventListener('DOMContentLoaded', initApp());

function initApp() { 
  loadEventListeners();
}


//  ================ Listeners ================ //
function loadEventListeners() { 
  dom.inputs.forEach(input => {
    input.addEventListener('input', calculateWeight)
  });
}


//  ================ Calculate ================ //
function calculateWeight(evt) { 
  hideError();
  const currentInput = evt.target.name;

  if (currentInput === 'pounds') {
    poundsValue = Number(dom.pounds.value);

    if (poundsValue < 0 || isNaN(poundsValue)) {
      displayError();
      hideResult();
      return;
    }

    kgValue = (poundsValue * 0.453592).toFixed(2);
    dom.kg.value = kgValue;

    displayResult('kg');
  }

  else if (currentInput === 'kg') {
    kgValue = Number(dom.kg.value);

    if (kgValue < 0 || isNaN(kgValue)) {
      displayError();
      hideResult();
      return;
    }

    poundsValue = ( kgValue * 2.20462).toFixed(2);
    dom.pounds.value = poundsValue;

    displayResult('pounds');
  }
}


//  ================ Display ================ //
function displayResult(type) {

  if (type === 'kg') {
    dom.result.innerHTML = `Your weight in kg is: <span>${kgValue}</span>`;
  }

  else if (type === 'pounds') {
    dom.result.innerHTML = `Your weight in pounds is: <span>${poundsValue}</span>`;
  }

  else {
    throw new Error(`Unknown type ${type}. Only 'kg' and 'pounds' are supported.`);
  }

  dom.result.classList.remove('d-none');
}

function hideResult() {
  dom.result.classList.add('d-none');
}


function displayError() { 
  clearTimeout(timeout);
  dom.error.innerHTML = 'Please enter a valid weight.'
  dom.error.classList.remove('d-none');

  timeout = setTimeout(() => {
    dom.error.classList.add('d-none');
  }, 3000);
}

function hideError() {
  dom.error.classList.add('d-none');
}