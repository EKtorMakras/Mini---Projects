import { dom } from './DOM.js';


let bmiNumber = ''
let bmiText = ''

document.addEventListener('DOMContentLoaded', initApp());


function initApp() { 
  loadEventListeners();
}



// =============== Listeners =============== //
function loadEventListeners() { 
  dom.calculateBtn.addEventListener('click', () => {
    calculateBmi();
  })
}



// =============== Calculations =============== //
function calculateBmi() {
  const height = Number(dom.inputHeight.value) / 100;
  const weight = Number(dom.inputWeight.value);

  const bmiValue = (weight / (height**2)).toFixed(2);

  bmiNumber = bmiValue;

  calculateBmiCategory(bmiValue);
  displayValues();
}

function calculateBmiCategory(value) {
  if (value < 18.5) {
    bmiText = 'Under Weight';
  }
  else if (value >= 18.5 && value <= 24.9) {
    bmiText = 'Normal Weight';
  }
  else if (value >= 25 && value <= 29.9) {
    bmiText = 'Over Weight';
  }
  else {
    bmiText = 'Obesity';
  }
}


// =============== Display Values =============== //
function displayValues() { 
  dom.result.classList.remove('hidden');

  dom.resultNumber.textContent = bmiNumber;
  dom.resultText.textContent = bmiText;
}