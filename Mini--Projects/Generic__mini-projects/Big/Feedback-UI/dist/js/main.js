import { dom } from './DOM.js';



//  ================ Variables ================ //
let rating;


//  ================ Init ================ //
document.addEventListener('DOMContentLoaded', initApp());


function initApp() { 
  loadEventListeners();
}



//  ================ Listeners ================ //
function loadEventListeners() { 
  dom.ratings.forEach(rating => {
    rating.addEventListener('click', setActiveRating);
  });

  dom.btn.addEventListener('click', sendRating);
}



//  ================ General ================ //
function setActiveRating(evt) {
  const currentRating = evt.target.closest('.feedback__rating');
  
  if (currentRating) {
    rating = currentRating.dataset.id;
    
    dom.ratings.forEach(rating => { 
      rating.classList.remove('active');
    })

    currentRating.classList.add('active');
  }
}

function sendRating() {
  if (!rating) return;

  displayFeedbackText();
}

//  ================ Display ================ //
function displayFeedbackText() {
  dom.feedback.innerHTML = `
    <p class="feedback__result-thanks">Thank You!</p>
    <p class="feedback__result-rating">Feedback: <span>${rating}</span></p>
    <p class="feedback__result-desc">We'll use your feedback to improve our customer support.</p>
  `
}