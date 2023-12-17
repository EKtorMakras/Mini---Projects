import { dom } from './DOM.js';
import { baseUrl } from './data.js';


document.addEventListener('DOMContentLoaded', initApp());


function initApp() { 
  loadInputListener();
}


// Variables


// Listeners
function loadInputListener() { 
  dom.inputEl.addEventListener('keyup', (evt) => {
    const value = evt.target.value;
    const key = evt.code

    if (!value) {
      updateInfoText('Type a word and press enter');
      return;
    };
    
    if (evt.code === 'Enter') {
      fetchResults(value.trim());
    }
  })
}


// Fetch Results
async function fetchResults(word) { 
  const url = `${baseUrl}/${word}`;

  dom.meaningContainer.classList.add('d-none');
  displayLoader();
  updateInfoText(`Searching the meaning of ${word}`);

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (!response.ok) {
      if (data && typeof data === 'object') {
        const { title, message , resolution } = data;
        const error = {
          title: title || 'No Definitions Found',
          message: message || "Sorry, we couldn't find definitions for the word you were looking for.",
          resolution: resolution || 'You can try the search again at a later time or head to the web instead.',
        };
        hideLoader();
        hideInfoText();
        displayApiError(error);
        return;
      } 
      else {
        throw new Error();
      }
    }

    dom.meaningContainer.classList.remove('d-none');
    dom.meaningTitle.innerHTML = word;
    hideError();
    hideInfoText();

    const definitions = [ ...extractDefinitions(data)];
    const audioSrc = getPhoneticSrc(data);
    
    setAudioSrc(audioSrc);
    displayDefinitions(definitions)
    hideLoader();
  }
  catch (err) {
    hideLoader()
    displayApiError(err);
  }
}


function extractDefinitions(data) {
  const definitionsArray = data.reduce((arr, obj) => {
    const meanings = obj.meanings || [];
    if (meanings.length > 0) {
      const firstMeaning = meanings[0];
      const definitions = firstMeaning.definitions || [];
      if (definitions.length > 0) {
        const firstDefinition = definitions[0].definition;
        if (firstDefinition) {
          arr.push(firstDefinition);
        }
      }
    }
    return arr;
  }, []);

  return definitionsArray;
}



// Display
function displayApiError(err) {

  dom.error.classList.remove('d-none');

  if (typeof err === 'object') {
    const { title, message, resolution } = err;
    dom.error.innerHTML = `
      <h4>${title}</h4>
      <p>${message}</p>
      <p>${resolution}</p>
  `;
  } else { 
    dom.error.innerHTML = `
      <p class="error">${err.message}</p>
    `
  }
}

function hideError (){
  dom.error.classList.add('d-none');
}

function displayLoader() {
  dom.loader.classList.remove('d-none');
}

function hideLoader() {
  dom.loader.classList.add('d-none');
}

function updateInfoText(text) { 
  dom.infoText.innerHTML = text;
  dom.infoText.classList.remove('d-none');
}

function hideInfoText() { 
  dom.infoText.classList.add('d-none');
}


function displayDefinitions(definitions) {
  dom.meaningDesc.innerHTML = definitions.map((definition, index) => {
    const separator = index !== definitions.length - 1 ? '<span class="separator"></span>' : '';
    return `
      <span>${definition}</span>${separator}
    `;
  }).join('');
}


// Helpers
function getPhoneticSrc(data) {
  const phonetics = data[0].phonetics;
  const audio = phonetics.find(item => item.audio)?.audio;

  return audio;
}


function setAudioSrc(src) {
  dom.audio.src = src;
}