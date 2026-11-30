import fetchFollowers from "./fetchFollowers.js";
import displayFollowers from "./displayFollowers.js";
import paginate from "./paginate.js";
import displayButtons from "./displayButtons.js";

// DOM Elements
const title = document.querySelector(".section-title h1");
const btnContainer = document.querySelector(".btn-container");

// Init App
window.addEventListener("DOMContentLoaded", initApp());

// Functions

let index = 0;
let pages = [];

function setUpUI() {
  displayFollowers(pages[index]);
  displayButtons(btnContainer, pages, index);
}

async function initApp() {
  const followers = await fetchFollowers();
  title.textContent = "Pagination";
  pages = paginate(followers);

  setUpUI();

  console.log(pages);
}

// Button Event Listener
btnContainer.addEventListener("click", (evt) => {
  if (evt.target.classList.contains(".btn-container")) return;

  if (evt.target.classList.contains("page-btn")) {
    index = parseInt(evt.target.dataset.index);
    setUpUI();
  }

  if (evt.target.classList.contains("next-btn")) {
    index++;
    if (index >= pages.length) {
      index = 0;
    }
    setUpUI();
  }

  if (evt.target.classList.contains("prev-btn")) {
    index--;
    if (index < 0) {
      index = pages.length - 1;
    }
    setUpUI();
  }
});
