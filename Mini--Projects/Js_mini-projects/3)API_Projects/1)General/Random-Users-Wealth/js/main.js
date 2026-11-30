import { dom } from "./DOM.js";
import { baseUrl } from "./data.js";
import { randomNumberBetween } from "./utils.js";

//  ================ Variables ================ //
let data = [];
const initialUsers = 3;

//  ================ Init ================ //
document.addEventListener("DOMContentLoaded", initApp());

function initApp() {
  getRandomUser();
  loadEventListeners();
}

//  ================ Listeners ================ //
function loadEventListeners() {
  dom.addUserBtn.addEventListener("click", () => {
    getRandomUser(1);
  });
  dom.doubleBtn.addEventListener("click", doubleMoney);
  dom.sortBtn.addEventListener("click", sortByRichest);
  dom.showMillionairesBtn.addEventListener("click", showMillionaires);
  dom.calculateWealthBtn.addEventListener("click", calculateWealth);
}

//  ================ Fetch ================ //
async function getRandomUser(numberOfUsers = initialUsers) {
  const url = `${baseUrl}/?results=${numberOfUsers}`;

  const res = await fetch(url);
  const data = await res.json();

  data.results.forEach((user) => {
    const newUser = {
      name: `${user.name.first} ${user.name.last}`,
      money: randomNumberBetween(10000, 1000000),
    };

    addData(newUser);
  });
}

//  ================ Utils ================ //
function addData(obj) {
  data.push(obj);

  updateDOM();
}

// Update DOM
function updateDOM(providedData = data) {
  // Clear main
  dom.main.innerHTML = `<h2><strong>Person</strong> Wealth</h2>`;

  providedData.forEach((item) => {
    const element = document.createElement("div");
    element.classList.add("person");
    element.innerHTML = `<strong>${item.name}</strong> ${formatMoney(item.money)}`;
    dom.main.appendChild(element);
  });
}

// Double Money
function doubleMoney() {
  data = data.map((user) => {
    return {
      ...user,
      money: user.money * 2,
    };
  });

  updateDOM();
}

// Sort Users by Richest
function sortByRichest() {
  data.sort((a, b) => b.money - a.money);
  updateDOM();
}

// Show only millionaires
function showMillionaires() {
  data = data.filter((user) => user.money > 1000000);
  updateDOM();
}

// Calculate Wealth
function calculateWealth() {
  const totalWealth = data.reduce((acc, user) => acc + user.money, 0);

  const wealthEl = document.createElement("div");
  wealthEl.innerHTML = `<h3>Total Wealth: <strong>${formatMoney(totalWealth)}</strong></h3>`;
  dom.main.appendChild(wealthEl);
}

// Format money
function formatMoney(amount) {
  // Parse the amount to a number
  const numberAmount = parseFloat(amount);

  // Check if the amount is a number
  if (isNaN(numberAmount)) {
    throw new Error("The provided amount must be a number or a string that can be parsed to a number.");
  }

  // Format the number as money
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(numberAmount);
}
