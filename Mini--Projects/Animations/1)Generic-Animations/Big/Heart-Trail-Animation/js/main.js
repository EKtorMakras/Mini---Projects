import { dom } from './DOM.js';
import { randomNumberBetween } from './utils.js';


//  ================ Variables ================ //


//  ================ Init ================ //
document.addEventListener('DOMContentLoaded', initApp());


function initApp() { 
  loadEventListeners();
}



//  ================ Listeners ================ //
function loadEventListeners() { 
  dom.body.addEventListener('mousemove', onMouseMove)
}


//  ================ Calculate ================ //
function onMouseMove(evt) { 
  const x = evt.offsetX;
  const y = evt.offsetY;

  const size = randomNumberBetween(10, 300);
  const hueRotate = randomNumberBetween(0, 1200)

  const spanEl = document.createElement('span');
  spanEl.classList.add('heart');
  spanEl.style.left = x + 'px';
  spanEl.style.top = y + 'px';
  spanEl.style.width = size + 'px';
  spanEl.style.height = size + 'px';
  spanEl.style.filter = `hue-rotate(${hueRotate}deg)`;
  spanEl.style.animation = 'heartTrail 7s linear forwards';
  dom.body.appendChild(spanEl);

  setTimeout(() => {
    spanEl.remove();
  }, 3000);
}


//  ================ Display ================ //