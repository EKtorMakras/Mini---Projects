import { dom } from './DOM.js';


//  ================ Init ================ //
document.addEventListener('DOMContentLoaded', initApp());


function initApp() { 
  loadEventListeners();
}


//  ================ Listeners ================ //
function loadEventListeners() { 
  dom.btn.addEventListener( 'click', openPopup );
  dom.closeIcon.addEventListener( 'click', closePopup );
}


//  ================ Display ================ //
function openPopup() { 
  dom.popup.classList.remove('hidden'); 
}

function closePopup() { 
  dom.popup.classList.add('hidden'); 
  dom.video.pause(); 
}