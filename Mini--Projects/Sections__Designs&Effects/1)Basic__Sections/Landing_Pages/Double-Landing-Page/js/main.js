import { dom } from './DOM.js';



//  ================ Variables ================ //


//  ================ Init ================ //
document.addEventListener('DOMContentLoaded', initApp());


function initApp() { 
  loadEventListeners();
}



//  ================ Listeners ================ //
function loadEventListeners() { 
  dom.leftPart.addEventListener('mouseenter', () => {
    setActivePart('left');
  })
  dom.leftPart.addEventListener('mouseleave', () => {
    removeActivePart('left');
  })

  dom.rightPart.addEventListener('mouseenter', () => {
    setActivePart('right');
  })
  dom.rightPart.addEventListener('mouseleave', () => {
    removeActivePart('right');
  })
}


//  ================ Display ================ //
function setActivePart(part) { 
  
  if (part === 'left') { 
    dom.wrapper.classList.add('active-left');
  }
  else if (part === 'right') { 
    dom.wrapper.classList.add('active-right');
  }
}


function removeActivePart(part) { 
  
  if (part === 'left') { 
    dom.wrapper.classList.remove('active-left');
  }
  else if (part === 'right') { 
    dom.wrapper.classList.remove('active-right');
  }
}