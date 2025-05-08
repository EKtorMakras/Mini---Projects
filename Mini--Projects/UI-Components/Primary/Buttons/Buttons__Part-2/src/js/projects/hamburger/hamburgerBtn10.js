import { getDomElement } from "../../utils.js";
import { setupHamburgerButton } from "./hamburger-utils.js";

setupHamburgerButton(".hamburgerBtn10__btn");

const btn = getDomElement(".hamburgerBtn10__btn");
const lines = getDomElement(".hamburgerBtn10__line", true);

const animations = {
    open: "hamburgerBtn10-to-open 1s forwards",
    close: "hamburgerBtn10-to-close 1s forwards",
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
