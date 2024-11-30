import { getDomElement } from "../../utils.js";

const btn = getDomElement(".hamburgerBtn2__btn");

function addEventListeners() {
    btn.addEventListener("click", () => {
        console.log("clicked");
        btn.classList.toggle("active");

        btn.querySelectorAll(".hamburgerBtn2__line").forEach((line) => {
            line.classList.toggle("active");
        });
    });
}

addEventListeners();
