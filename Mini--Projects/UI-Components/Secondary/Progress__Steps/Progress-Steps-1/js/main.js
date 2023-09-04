import { dom } from './DOM.js';



//  ================ Variables ================ //
let currentChecked = 1;


//  ================ Init ================ //
document.addEventListener('DOMContentLoaded', initApp());

function initApp() { 
  loadEventListeners();
  console.log(dom.steps);
}


//  ================ Listeners ================ //
function loadEventListeners() { 
  dom.nextBtn.addEventListener( 'click', () => {
    currentChecked++;

    if ( currentChecked > dom.steps.length ) { 
      currentChecked = dom.steps.length;
    }

    updateProgressStep();
  })

  dom.prevBtn.addEventListener( 'click', () => {
    currentChecked--;

    if ( currentChecked < 1) { 
      currentChecked = 1;
    }

    updateProgressStep();
  })
}


//  ================ Display ================ //
function updateProgressStep() {

  // Update Step Status
  dom.steps.forEach( (step, idx) => {

    if ( idx < currentChecked ) {
      step.classList.add( 'checked' );
      
      const innerText = () => {
        if ( idx === 0 ) return 'Start';
        else if ( idx === dom.steps.length - 1) return 'Final';
        else return `Step ${idx}`;
      }

      step.innerHTML = `
       <i class="fa-solid fa-check"></i>
       <span>${innerText()}</span>
      `
    }

    else {
      step.classList.remove( 'checked' );
      step.innerHTML = `
        <i class="fa-solid fa-times"></i>
      `
    }
  })

  // Update Progress Bar Width
  const checkedSum = document.querySelectorAll('.checked');
  const width = ((checkedSum.length - 1) / (dom.steps.length - 1)) * 100;
  dom.front.style.width = `${width}%`;


  // Update Btn Disabled Status
  if ( currentChecked === 1 ) {
    dom.prevBtn.disabled = true;
  }
  else if ( currentChecked === dom.steps.length) {
    dom.nextBtn.disabled = true;
  }
  else {
    dom.prevBtn.disabled = false;
    dom.nextBtn.disabled = false;
  }
}