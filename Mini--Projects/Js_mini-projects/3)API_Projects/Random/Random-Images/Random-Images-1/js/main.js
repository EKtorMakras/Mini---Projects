import { dom } from "./DOM.js";
import { baseUrl, endPoints, accessKey } from "./data.js";
import { randomNumberBetween } from "./utils.js";

document.addEventListener("DOMContentLoaded", initApp);

function initApp() {
  loadInputListeners();
  loadButtonListeners();
}

// Constants
const inputMin = parseInt(dom.input.min);
const inputMax = parseInt(dom.input.max);
let inputValue = parseInt(dom.input.value);
const pageNumber = randomNumberBetween(1, 500);
let imagesList = [];

// Listeners
function loadInputListeners() {
  dom.input.addEventListener("change", (evt) => {
    inputValue = parseInt(evt.target.value);
    const validation = validateInput();

    if (!validation) {
      dom.InputErrorMessage.classList.remove("d-none");
    } else {
      dom.InputErrorMessage.classList.add("d-none");
    }
  });
}

function loadButtonListeners() {
  dom.btn.addEventListener("click", () => {
    const validation = validateInput();
    if (!validation) return;

    fetchImages();
  });
}

// Fetch Data
async function fetchImages() {
  const url = `${baseUrl}${endPoints.photos}?per_page=${inputValue}&page=${pageNumber}&client_id=${accessKey}`;
  showLoader();

  try {
    const response = await fetch(url);
    const data = await response.json();
    imagesList = [...data];
    hideLoader();
    fillImageGallery();
  } catch (err) {
    console.log(err);
    hideLoader();
    displayFetchError(err);
  }
}

// Update UI
function fillImageGallery() {
  const list = imagesList
    .map((image) => {
      const {
        urls: { small: imgUrl },
      } = image;
      const { alt_description: imgAltDesc } = image;

      return `
    <div class="project__img">
      <img src="${imgUrl}" alt="${imgAltDesc}" title="${imgAltDesc}">
    </div>
    `;
    })
    .join("");

  dom.gallery.innerHTML = list;
}

function displayFetchError(err) {
  dom.gallery.innerHTML = `
    <p class="error-message error-message--fetch">${err.message}. Please try again later.</p>
  `;
}

function showLoader() {
  dom.btnText.classList.add("d-none");
  dom.btnLoader.classList.remove("d-none");
}

function hideLoader() {
  dom.btnText.classList.remove("d-none");
  dom.btnLoader.classList.add("d-none");
}

// Helpers
function validateInput() {
  const validation = inputValue >= inputMin && inputValue <= inputMax;

  return validation;
}
