import { BASE_URL } from "./src/env.js";

import presentDrinks from "./src/presentDrinks.js";
import "./src/searchForm.js";

const endPoint = "/search.php?s=a";

const url = BASE_URL + endPoint;

// Init App
document.addEventListener("DOMContentLoaded", initApp());

// Functions
async function initApp() {
  presentDrinks(url);
}
