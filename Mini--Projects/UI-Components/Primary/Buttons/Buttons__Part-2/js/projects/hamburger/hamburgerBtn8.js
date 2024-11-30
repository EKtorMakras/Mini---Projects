import { getDomElement } from "../../utils.js";

const btn = getDomElement(".hamburgerBtn8__btn");

function addEventListeners() {
    btn.addEventListener("click", () => {
        btn.querySelectorAll(".rectangle").forEach((rectangle) => {
            rectangle.classList.toggle("open");
        });
    });
}

addEventListeners();
