import { dom } from './DOM.js';
import { baseUrl, endPoints } from './data.js';



document.addEventListener('DOMContentLoaded', initApp());


function initApp() { 
  loadBtnListener();
}


function loadBtnListener() { 
  dom.btn.addEventListener('click', () => {
    fetchAnimeChar();
  })
}



// Fetch
async function fetchAnimeChar() { 
  const url = `${baseUrl}${endPoints.img}`

  setLoadingStatus(true);
  displayResults();
  setImgUrl('./images/oval-primary.svg');
  setArtist('updating...');

  try {
    const response = await fetch(url);
    const data = await response.json();

    const { artist , url : imgUrl } = data;
    
    setArtist(artist);
    setImgUrl(imgUrl);
    setLoadingStatus(false);
  }
  catch (err) {
    displayApiError(err);
    setLoadingStatus(false);
  }
}



// UI
function displayResults() { 
  dom.results.classList.remove('d-none');
}

function hideResults() { 
  dom.results.classList.add('d-none');
}

function setArtist(artist) {
  dom.artist.classList.remove('hidden');
  dom.artist.innerHTML = artist;
}

function setImgUrl(imgUrl) { 
  dom.img.src = imgUrl;
}

function displayApiError(err) {
  displayResults();
  dom.results.innerHTML = `
    <div class="error">${err.message}</div>
  `
}


// Utils
function setLoadingStatus(condition) { 
  if (condition) {
    dom.btn.classList.add('loading');
    dom.btn.innerHTML = `
      <img src="./images/oval.svg" class="anime-card__btn-loader"/>
    `
  }
  else {
    dom.btn.classList.remove('loading');
    dom.btn.innerHTML = "Get Anime Pic"
  }
}