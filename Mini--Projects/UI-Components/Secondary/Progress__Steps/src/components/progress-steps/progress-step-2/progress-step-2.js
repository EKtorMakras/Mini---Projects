import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./progress-step-2.html?raw";
import "./progress-step-2.scss";

class ProgressStep2 extends BaseComponent {
  constructor() {
    super(markup);
  }

  setup() {
    const progress = this.querySelector(".progress");
    const prevButton = this.querySelector(".progressStep2__btn--prev");
    const nextButton = this.querySelector(".progressStep2__btn--next");
    const circles = this.querySelectorAll(".progressStep2__circle");
    let currentActive = 1;

    const update = () => {
      circles.forEach((circle, index) => circle.classList.toggle("active", index < currentActive));
      progress.style.width = `${((currentActive - 1) / (circles.length - 1)) * 100}%`;

      if (currentActive === 1) {
        prevButton.disabled = true;
      } else if (currentActive === circles.length) {
        nextButton.disabled = true;
      } else {
        prevButton.disabled = false;
        nextButton.disabled = false;
      }
    };

    nextButton.addEventListener("click", () => {
      currentActive = Math.min(currentActive + 1, circles.length);
      update();
    });

    prevButton.addEventListener("click", () => {
      currentActive = Math.max(currentActive - 1, 1);
      update();
    });
  }
}

defineComponent("progress-step-2", ProgressStep2);
