import { dom } from './DOM.js';



//  ================ Variables ================ //
const size = '50';
const colors = [ 'crimson', 'orange', 'lightblue', 'lightgreen', 'green' ];
let currentIndex = 0;


//  ================ Init ================ //
document.addEventListener('DOMContentLoaded', initApp());


function initApp() { 
  loadEventListeners();
  setEmoji();
}



//  ================ Listeners ================ //
function loadEventListeners() { 
  dom.stars.forEach(star => {
    star.addEventListener('mouseover', (evt) => {
      highlightPrevStars(evt, 'hover')
    });
    star.addEventListener('click', (evt) => {
      highlightPrevStars(evt, 'click')
    });
    star.addEventListener('mouseleave', removeHighlightStars);
  });
}



//  ================ Display ================ //
function highlightPrevStars(evt,type) {
  const currentStar = evt.target;

  const idx = dom.stars.findIndex(star => star === currentStar);
  
  dom.stars.forEach((star, i) => { 
    if (i <= idx) { 
      star.classList.add(`${type === 'hover' ? 'hovered' : 'active'}`)
      if (type === 'click') { 
        currentIndex = idx;
        setEmoji();
      }
    }
    else {
      star.classList.remove(`${type === 'hover' ? 'hovered' : 'active'}`)
    }
  })
}

function removeHighlightStars() {
  dom.stars.forEach(star => star.classList.remove('hovered'));
}

function setEmoji() {
  dom.emojis.forEach(emoji => {
    emoji.style.transform = `translateX(-${size * currentIndex}px)`;
    emoji.style.color = colors[ currentIndex ];
  })
}