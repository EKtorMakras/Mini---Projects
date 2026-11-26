import "../css/normalize.css";
import "../sass/style.scss";

const allLinks = document.querySelectorAll("a");

allLinks.forEach((link) => {
  link.addEventListener("click", (e) => e.preventDefault());
});

//* ------------------------- Vertical Menus ------------------------- *//
//$ --------------- verticalMenu5 --------------- $//
const verticalMenu5List = document.querySelector(".verticalMenu5__list");
const verticalMenu5Cursor = document.querySelector(".verticalMenu5 .cursor");

function loadVerticalMenu5Listeners() {
  verticalMenu5List.addEventListener("mousemove", (e) => {
    const rect = verticalMenu5List.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    verticalMenu5Cursor.style.left = `${x}px`;
    verticalMenu5Cursor.style.top = `${y}px`;
  });
}

loadVerticalMenu5Listeners();
//$ --------------- End Of verticalMenu5 --------------- $//
//* ------------------------- End Of Vertical Menus ------------------------- *//
