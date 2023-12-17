import { dom } from './DOM.js';
import { toProperCase } from './utils.js';


//  ================ Init ================ //
document.addEventListener('DOMContentLoaded', initApp());

function initApp() { 
  loadEventListeners();
}


//  ================ Listeners ================ //
function loadEventListeners() { 
  dom.form.addEventListener('submit', onFormSubmit);
  dom.inputs.forEach(input => {
    input.addEventListener('input', onInput);
  })
}


//  ================ General ================ //
function onFormSubmit(evt) {
  evt.preventDefault();

  checkRequired(['username', 'email', 'password', 'password2']);
  checkLength('username',3, 15);
  checkLength('password',6, 20);
  checkEmail(dom.email.value);
  checkPasswordsMatch('password', 'password2');
}

function onInput(evt) {
  const parentGroup = evt.target.closest('.input-group');
  parentGroup.classList.remove('error');
  parentGroup.classList.remove('success');
}


function getFieldName(input) {
  const text = input === 'password2' ? `Confirm Password` : toProperCase(input);
  return text;
}


//  ================ Checks ================ //
function checkEmail(email) {
  if(email) {
    const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    if (re.test(email.trim().toLowerCase()))   {
      showSuccess('email');
    } 
    else {
      showError('email', 'Please provide a valid email address');
    };
  }
}

function checkRequired(inputArr) {
  inputArr.forEach(input => {
    const currentEl = dom[input];
    const message = `${getFieldName(input)} is required`;

    if(currentEl.value.trim() === ''){
      showError(input, message);
    }
  });
}

function checkLength(input, min, max) {
  const value = dom[input].value;

  if(value) {

    if(value.length < min) {
      showError(input, `${getFieldName(input)} must be at least ${min} characters`)
    }

    else if (value.length > max) {
      showError(input, `${getFieldName(input)} must be less than ${max} characters`)
    }

    else {
      showSuccess(input);
    }
  }
}

function checkPasswordsMatch(input1, input2) {
  if(dom[input1].value !== dom[input2].value) {
    showError(input2, 'Passwords do not match');
  }
  else if(dom[input2].value) {
    showSuccess(input2);
  }
}



//  ================ Display ================ //
function showError(el, msg) {
  const selectedEl = dom[el];
  const parentGroup = selectedEl.closest('.input-group');
  const messageEl = parentGroup.querySelector('small')

  parentGroup.classList.remove('success');
  parentGroup.classList.add('error');
  messageEl.textContent = msg;
}

function showSuccess(el, msg) {
  const selectedEl = dom[el];
  const parentGroup = selectedEl.closest('.input-group');

  parentGroup.classList.remove('error');
  parentGroup.classList.add('success');
}