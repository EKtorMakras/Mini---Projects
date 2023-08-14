import { dom } from './DOM.js';
import { randomNumberBetween } from './utils.js';



//  ================ Variables ================ //
const chars = '0123456789abcdefghijklmnopqrstuvwxtz!@#$%^&*()_+?:{}[]ABCDEFGHIJKLMNOPQRSTUVWXYZ'
const passLength = 14;
let alertTimeout;



//  ================ Init ================ //
document.addEventListener('DOMContentLoaded', initApp());


function initApp() { 
  loadEventListeners();
}



//  ================ Listeners ================ //
function loadEventListeners() { 
  dom.btn.addEventListener('click', createPassword);
  dom.copyIcon.addEventListener('click', copyPassword);
}



//  ================ Password ================ //
function createPassword() {
  let password = '';

  for (let i = 0; i < passLength; i++) {
    const randomNumber = randomNumberBetween(0, chars.length - 1);
    const randomElement = chars[ randomNumber ];
    
    password += randomElement;
  }

  fillInput(password);
}

function copyPassword() { 
  dom.input.select();
  dom.input.setSelectionRange(0, 9999);
  navigator.clipboard.writeText(dom.input.value);

  displayAlert();
}


//  ================ Display ================ //
function fillInput(pass) {
  dom.input.value = pass;
}

function displayAlert() {
  clearTimeout(alertTimeout);
  dom.alert.classList.add('active');

  alertTimeout = setTimeout(() => {
    dom.alert.classList.remove('active');
  }, 3500);
}