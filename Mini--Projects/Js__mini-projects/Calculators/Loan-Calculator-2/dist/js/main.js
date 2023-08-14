import { dom } from './DOM.js';


//  ================ Variables ================ //
let monthlyPayment;


//  ================ Init ================ //
document.addEventListener('DOMContentLoaded', initApp());


function initApp() { 
  loadEventListeners();
}


//  ================ Listeners ================ //
function loadEventListeners() {
  dom.inputs.forEach(input => {
    input.addEventListener('input', calculateLoan);
  });
}



//  ================ Calculate ================ //
function calculateLoan() {
  const amountValue = Number(dom.loanAmount.value);
  const rateValue = Number(dom.interestRate.value);
  const monthsValue = Number(dom.months.value);

  if (amountValue && rateValue && monthsValue) { 
    const interest = (amountValue * (rateValue * 0.01) / monthsValue);
    monthlyPayment = (amountValue / monthsValue + interest).toFixed(2);

    displayResult();
  }
}


//  ================ Display ================ //
function displayResult() {
  dom.result.textContent = `Monthly Payment: ${monthlyPayment}`;
}