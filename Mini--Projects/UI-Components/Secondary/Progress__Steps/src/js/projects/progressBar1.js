import { getDomElement } from "../utils.js";

const prevBtn = getDomElement(".progressStep1 .progress__btn--prev");
const nextBtn = getDomElement(".progressStep1 .progress__btn--next");
const steps = getDomElement(".progressStep1 .progress__step", true);
const front = getDomElement(".progressStep1 .progress__bar--front");

let currentChecked = 1;

function loadEventListeners() {
  nextBtn.addEventListener("click", () => {
    currentChecked++;

    if (currentChecked > steps.length) {
      currentChecked = steps.length;
    }

    updateProgressStep();
  });

  prevBtn.addEventListener("click", () => {
    currentChecked--;

    if (currentChecked < 1) {
      currentChecked = 1;
    }

    updateProgressStep();
  });
}

function updateProgressStep() {
  // Update Step Status
  steps.forEach((step, idx) => {
    if (idx < currentChecked) {
      step.classList.add("checked");

      const innerText = () => {
        if (idx === 0) return "Start";
        else if (idx === steps.length - 1) return "Final";
        else return `Step ${idx}`;
      };

      step.innerHTML = `
       <i class="fa-solid fa-check"></i>
       <span>${innerText()}</span>
      `;
    } else {
      step.classList.remove("checked");
      step.innerHTML = `
        <i class="fa-solid fa-times"></i>
      `;
    }
  });

  // Update Progress Bar Width
  const checkedSum = document.querySelectorAll(".checked");
  const width = ((checkedSum.length - 1) / (steps.length - 1)) * 100;
  front.style.width = `${width}%`;

  // Update Btn Disabled Status
  if (currentChecked === 1) {
    prevBtn.disabled = true;
  } else if (currentChecked === steps.length) {
    nextBtn.disabled = true;
  } else {
    prevBtn.disabled = false;
    nextBtn.disabled = false;
  }
}

loadEventListeners();
