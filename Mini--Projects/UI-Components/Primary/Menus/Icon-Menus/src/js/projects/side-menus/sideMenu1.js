import { getDomElement } from "../../utils.js";

const listItems = getDomElement(".sideMenu1__item", true);
const bg = getDomElement(".sideMenu1 .bg");

function addEventListeners() {
  listItems.forEach((item) => {
    item.addEventListener("mouseover", () => {
      // Remove "active" class from all items
      listItems.forEach((otherItem) => {
        otherItem.classList.remove("active");
      });

      // Add "active" class to the hovered item
      item.classList.add("active");

      // Apply bg
      const color = item.dataset.color;
      bg.style.backgroundColor = color;
    });
  });
}

addEventListeners();
