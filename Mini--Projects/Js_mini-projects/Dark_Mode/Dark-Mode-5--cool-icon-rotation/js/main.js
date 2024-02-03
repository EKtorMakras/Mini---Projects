import { dom } from './DOM.js';


//  ================ Variables ================ //


//  ================ Init ================ //
document.addEventListener('DOMContentLoaded', initApp);

function initApp() { 
  loadEventListeners();
}


//  ================ Listeners ================ //
function loadEventListeners() { 
  dom.themeToggleBtn.addEventListener('click', toggleTheme)
}


//  ================ Display ================ //
function toggleTheme() {
  document.body.classList.toggle('dark');
  const currentRotation = parseInt(getComputedStyle(dom.sunMoonContainer).getPropertyValue('--rotation'));
  dom.sunMoonContainer.style.setProperty('--rotation', currentRotation + 180);
}