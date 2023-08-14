import { dom } from './DOM.js';
import { baseUrl, apiKey } from './data.js';
import { randomNumberBetween } from './utils.js'



//  ================ Variables ================ //
const emojis = [];


//  ================ Init ================ //
document.addEventListener('DOMContentLoaded', initApp());


function initApp() { 
  loadEventListeners();
  fetchEmojis();
}



//  ================ Listeners ================ //
function loadEventListeners() { 
  dom.emojiBox.addEventListener('click', displayResult)
  dom.emojiBox.addEventListener('keydown', (evt) => {
    if (evt.code === 'Enter') {
      displayResult();
    }
  })
}



//  ================ Fetch ================ //
async function fetchEmojis() { 
  displayLoadingState();

  const url = `${baseUrl}?access_key=${apiKey}`

  try {
    const response = await fetch(url)
    const data = await response.json();
    
    for (let i = 0; i < 1500; i++) {
      emojis.push({
        character: data[ i ].character,
        desc: data[ i ].unicodeName
      })
    }

    displayResult();
  }

  catch (err) {
    console.log(err);
    displayErrorState();
  }
}


//  ================ Display ================ //
function displayLoadingState() {
  dom.emojiBox.innerHTML = 'Loading...'
}

function displayErrorState() {
  dom.emojiBox.innerHTML = 'Something went wrong. Please try again later.'
}


function displayResult() {
  const randomNumber = randomNumberBetween(0, 1500);
  const selectedEmoji = emojis[randomNumber];

  dom.emojiBox.innerHTML = selectedEmoji.character;
  dom.emojiDesc.innerHTML = selectedEmoji.desc
}