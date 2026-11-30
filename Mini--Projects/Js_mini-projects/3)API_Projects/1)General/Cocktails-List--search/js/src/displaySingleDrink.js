import { hideLoading } from "./toggleLoading.js";
import get from "./getElement.js";

function displayDrink(data) {
  hideLoading();

  const drink = data.drinks[0];

  const { strDrinkThumb: image, strDrink: name, strInstructions: desc } = drink;
  let list = [];

  document.title = name;

  Object.keys(drink).forEach((key) => {
    if (key.includes("strIngredient")) {
      list.push(drink[key]);
    }
  });

  const singleDrinkWrapper = get(".single-drink");

  list = list
    .map((ingredient) => {
      if (ingredient) {
        return `<li><i class='far fa-check-square'></i>${ingredient}</li>`;
      }
    })
    .join("");

  singleDrinkWrapper.innerHTML = `
    <img src="${image}" class="drink-img" alt="${name}">

    <article class="drink-info">
      <h2 class="drink-name">${name}</h2>
      <p class="drink-desc">${desc}</p>
      <ul class="drink-ingredients">${list}</ul>
      <a href="./index.html" class="btn">All cocktails</a>
    </article>
  `;
}

export default displayDrink;
