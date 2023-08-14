import { dom } from './DOM.js';



//  ================ Variables ================ //
const TotalCharacters = 50;


//  ================ Init ================ //
document.addEventListener('DOMContentLoaded', initApp());


function initApp() { 
  loadEventListeners();
  initValues();
}



//  ================ Listeners ================ //
function loadEventListeners() { 
  dom.textarea.addEventListener('keyup', calculateRemaining);
}



//  ================ General ================ //
function initValues() {
  dom.textarea.maxLength = TotalCharacters;
  dom.total.textContent = TotalCharacters;
  dom.remaining.textContent = TotalCharacters;
  dom.remaining.classList.add('safe');
}

function calculateRemaining() { 
  const charsCount = dom.textarea.value.length;
  const remaining = TotalCharacters - charsCount;
  const warningLimit = TotalCharacters - (TotalCharacters * 0.6);
  const dangerLimit = TotalCharacters - (TotalCharacters * 0.8);

  dom.total.textContent = charsCount;
  dom.remaining.textContent = remaining;

  if (remaining < dangerLimit) { 
    dom.remaining.classList.remove('safe');
    dom.remaining.classList.remove('warning');
    dom.remaining.classList.add('danger');
  }
  else if (remaining < warningLimit) {
    dom.remaining.classList.remove('safe');
    dom.remaining.classList.remove('danger');
    dom.remaining.classList.add('warning');
  }
  else {
    dom.remaining.classList.remove('warning');
    dom.remaining.classList.remove('danger');
    dom.remaining.classList.add('safe');
  }
}
