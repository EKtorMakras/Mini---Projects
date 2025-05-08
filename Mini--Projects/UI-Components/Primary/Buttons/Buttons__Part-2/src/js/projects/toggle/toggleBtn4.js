import { getDomElement } from "../../utils.js";

const inputToggle = getDomElement("#toggleBtn4__input");
const thumb = getDomElement(".toggleBtn4__thumb");

const animationName = "toggleBtn4";
const animations = {
    on: `${animationName}-on 250ms cubic-bezier(0.4, 0, 0.6, 1) forwards`,
    off: `${animationName}-off 250ms cubic-bezier(0.4, 0, 0.6, 1) forwards`,
};

inputToggle.addEventListener("change", (evt) => {
    const isChecked = inputToggle.checked;
    thumb.style.animation = isChecked ? animations.on : animations.off;
});
