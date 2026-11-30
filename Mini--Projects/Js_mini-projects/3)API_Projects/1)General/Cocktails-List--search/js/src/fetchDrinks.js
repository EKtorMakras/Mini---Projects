import { showLoading } from "./toggleLoading.js";

async function fetchDrinks(url) {
  showLoading();

  try {
    const response = await fetch(url);
    console.log(response);
    const data = await response.json();
    return data;
  } catch (err) {
    console.log(err);
  }
}

export default fetchDrinks;
