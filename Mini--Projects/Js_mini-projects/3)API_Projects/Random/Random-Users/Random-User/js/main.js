import { iconsData } from "./data.js";
import { URL } from "./data.js";

import { getDomElement } from "./utils.js";
import { getUser } from "./fetchUser.js";

// DOM elements
const img = getDomElement(".user-img");
const valuesList = getDomElement(".values-list");
const userTitle = getDomElement(".user-title");
const userValue = getDomElement(".user-value");
const randomUserBtn = getDomElement("#random-btn");

// Init
document.addEventListener("DOMContentLoaded", initApp);

// Event listeners
randomUserBtn.addEventListener("click", () => {
  showUser();
});

// Functions
function initApp() {
  fillIconsList();
  showUser();
}

async function showUser() {
  // Get User
  const person = await getUser();

  // Display User
  displayUser(person);
}

function displayUser(user) {
  const btns = [...getDomElement(".icon", true)];

  // Fill in the values
  img.src = user.image;
  userValue.textContent = user.name;
  userTitle.textContent = `My name is`;

  removeActive(btns);

  btns[0].classList.add("active");

  btns.forEach((btn) => {
    const label = btn.dataset.label;

    btn.addEventListener("click", () => {
      userTitle.textContent = `My ${label} is`;
      userValue.textContent = user[label];

      removeActive(btns);

      btn.classList.add("active");
    });
  });
}

function removeActive(items) {
  items.forEach((item) => {
    item.classList.remove("active");
  });
}

function fillIconsList() {
  const list = iconsData
    .map((data) => {
      return `
      <button class="icon" data-label="${data.label}">
      <span class="${data.icon}"></span>
      </button>
    `;
    })
    .join("");

  valuesList.innerHTML = list;
}
