import { dom } from './DOM.js';


//  ================ Init ================ //
document.addEventListener('DOMContentLoaded', initApp());


function initApp() { 
  loadEventListeners();
}


//  ================ Listeners ================ //
function loadEventListeners() { 
  window.addEventListener('mousemove', onMouseMove)
}


//  ================ Display ================ //
function onMouseMove(evt) {
  dom.xValue.textContent = evt.clientX;
  dom.yValue.textContent = evt.clientY;
}