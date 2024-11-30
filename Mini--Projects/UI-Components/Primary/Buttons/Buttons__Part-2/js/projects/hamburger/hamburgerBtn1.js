import { getDomElement } from "../../utils.js";

const menuBtn = getDomElement(".hamburgerBtn1__btn");
let menuOpen = false;

function addEventListeners() {
    menuBtn.addEventListener("click", () => {
        if (!menuOpen) {
            menuBtn.classList.add("open");
            menuOpen = true;
        } else {
            menuBtn.classList.remove("open");
            menuOpen = false;
        }
    });
}

addEventListeners();
