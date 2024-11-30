import { setupHamburgerButton, getDomElement } from "../../utils.js";

setupHamburgerButton(".hamburgerBtn4__btn");

const btn = getDomElement(".hamburgerBtn4__btn");
const lines = getDomElement(".hamburgerBtn4__line", true);

const animations = {
    open: "hamburgerBtn4-to-open 1s forwards",
    close: "hamburgerBtn4-to-close 1s forwards",
};

function initBtn() {
    if (!btn) return;

    let isExpanded = btn.getAttribute("aria-expanded") === "true";
    let hasBeenClicked = false;

    btn.addEventListener("click", () => {
        isExpanded = btn.getAttribute("aria-expanded") === "true";

        if (!isExpanded && hasBeenClicked) {
            lines.forEach((line) => {
                line.style.animation = animations.open;
            });
        }

        if (isExpanded) {
            lines.forEach((line) => {
                line.style.animation = animations.close;
            });
        }

        hasBeenClicked = true;
    });
}

initBtn();
