import { dom } from './DOM.js';
import { baseUrl, endPoints } from './data.js';



document.addEventListener('DOMContentLoaded', initApp());


function initApp() { 
  loadEventListeners();
}



// ================ Variables ================ //
let currentQuote;

// ================ Events ================ //
function loadEventListeners() {
  dom.quoteBtn.addEventListener('click', () => {
    getQuote();
  })
}



// ================ Get Data ================ //
async function getQuote() { 
  displayLoadingStatus();

  const url = `${baseUrl}${endPoints.randomQuotes}`
  
  try {
    const response = await fetch(url);
    const data = await response.json();
    currentQuote = data[ 0 ];
    
    displayQuoteData();
  }

  catch (err) { 
    console.log(err);
    displayErrorStatus();
  }
}


// ================ Display ================ //
function displayQuoteData() {
  const { content, author } = currentQuote;

  if (content) {
    dom.quoteText.innerHTML = `
    <i class="fa-solid fa-quote-left"></i>
    <span>${ content }</span>
    <i class="fa-solid fa-quote-right"></i>
    `;
  }
  else {
    dom.quoteText.textContent = 'No quote found.';
  }

  if (author) {
    dom.quoteAuthor.textContent = `~ ${author}`;
  }
  else {
    dom.quoteAuthor.textContent = 'No author found.'
  }

  dom.quoteBtn.textContent = 'Get Quote';
  dom.quoteBtn.disabled = false;
}

function displayLoadingStatus() {
  dom.quoteText.innerHTML = 'Updating...';
  dom.quoteAuthor.textContent = 'updating...';
  dom.quoteBtn.textContent = 'Loading...'
  dom.quoteBtn.disabled = true;
}

function displayErrorStatus() {
  dom.quoteText.innerHTML = 'No Quote Found';
  dom.quoteAuthor.textContent = '';
  dom.quoteBtn.textContent = 'Get Quote'
  dom.quoteBtn.disabled = true;
}