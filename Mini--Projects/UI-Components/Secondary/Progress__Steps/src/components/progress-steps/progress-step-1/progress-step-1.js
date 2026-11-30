import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./progress-step-1.html?raw";
import "./progress-step-1.scss";

function stepLabel(index, total) {
  if (index === 0) return "Start";
  if (index === total - 1) return "Final";
  return `Step ${index}`;
}

class ProgressStep1 extends BaseComponent {
  constructor() {
    super(markup);
  }

  setup() {
    const prevButton = this.querySelector(".progress__btn--prev");
    const nextButton = this.querySelector(".progress__btn--next");
    const steps = this.querySelectorAll(".progress__step");
    const front = this.querySelector(".progress__bar--front");
    let currentChecked = 1;

    const update = () => {
      steps.forEach((step, index) => {
        const isChecked = index < currentChecked;
        step.classList.toggle("checked", isChecked);
        step.innerHTML = isChecked
          ? `<i class="fa-solid fa-check"></i><span>${stepLabel(index, steps.length)}</span>`
          : `<i class="fa-solid fa-times"></i>`;
      });

      front.style.width = `${((currentChecked - 1) / (steps.length - 1)) * 100}%`;

      if (currentChecked === 1) {
        prevButton.disabled = true;
      } else if (currentChecked === steps.length) {
        nextButton.disabled = true;
      } else {
        prevButton.disabled = false;
        nextButton.disabled = false;
      }
    };

    nextButton.addEventListener("click", () => {
      currentChecked = Math.min(currentChecked + 1, steps.length);
      update();
    });

    prevButton.addEventListener("click", () => {
      currentChecked = Math.max(currentChecked - 1, 1);
      update();
    });
  }
}

defineComponent("progress-step-1", ProgressStep1);
