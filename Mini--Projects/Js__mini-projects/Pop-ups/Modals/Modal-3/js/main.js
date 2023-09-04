import { dom } from './DOM.js';



//  ================ Variables ================ //


//  ================ Init ================ //
document.addEventListener('DOMContentLoaded', initApp());


function initApp() { 
  loadEventListeners();
}



//  ================ Listeners ================ //
function loadEventListeners() { 
  dom.project.addEventListener('click', checkProjectClick);
  dom.cta.addEventListener('click', openPopUp);
  dom.popup.closeBtn.addEventListener('click', closePopUp);
}



//  ================ Display ================ //
function closePopUp() {
  dom.project.classList.remove('blurred');
  dom.popup.el.classList.add('hidden');
}

function openPopUp() {
  dom.project.classList.add('blurred');
  dom.popup.el.classList.remove('hidden');
}


function checkProjectClick(evt) { 
  if (!evt.target.closest('.project__btn')) {
    closePopUp();
  }
}