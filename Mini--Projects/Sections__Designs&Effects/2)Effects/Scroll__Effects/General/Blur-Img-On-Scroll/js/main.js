import { dom } from './DOM.js';



//  ================ Variables ================ //


//  ================ Init ================ //
document.addEventListener('DOMContentLoaded', initApp());


function initApp() { 
  loadEventListeners();
}



//  ================ Listeners ================ //
function loadEventListeners() { 
  window.addEventListener('scroll', updateImage)
}



//  ================ Display ================ //
function updateImage() { 
  dom.bgImage.style.opacity = 1 - window.scrollY / 1000;
}