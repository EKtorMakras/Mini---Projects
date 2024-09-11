import { getDomElement } from "../utils.js";

const progress = getDomElement(".progressStep2 .progress ");
const prevBtn = getDomElement(".progressStep2__btn--prev");
const nextBtn = getDomElement(".progressStep2__btn--next");
const circles = getDomElement(".progressStep2__circle", true);

let currentActive = 1;

function loadEventListeners() {
    nextBtn.addEventListener("click", () => {
        currentActive++;

        if (currentActive > circles.length) {
            currentActive = circles.length;
        }

        update();
    });
    prevBtn.addEventListener("click", () => {
        currentActive--;

        if (currentActive < 1) {
            currentActive = 1;
        }

        update();
    });
}

function update() {
    circles.forEach((circle, idx) => {
        if (idx < currentActive) {
            circle.classList.add("active");
        } else {
            circle.classList.remove("active");
        }
    });

    const activeCircles = getDomElement(".progressStep2__circle.active", true);

    const progressWidth =
        ((activeCircles.length - 1) / (circles.length - 1)) * 100;
    progress.style.width = `${progressWidth}%`;

    if (currentActive === 1) {
        prevBtn.disabled = true;
    } else if (currentActive === circles.length) {
        nextBtn.disabled = true;
    } else {
        prevBtn.disabled = false;
        nextBtn.disabled = false;
    }
}

loadEventListeners();
