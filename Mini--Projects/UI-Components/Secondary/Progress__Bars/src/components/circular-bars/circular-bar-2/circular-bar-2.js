import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./circular-bar-2.html?raw";
import "./circular-bar-2.scss";

const DEFAULT_VALUE = 65;
const DEFAULT_DURATION = 2000;

class CircularBar2 extends BaseComponent {
  constructor() {
    super(markup);
  }

  // value="65": the percentage the bar fills to on hover.
  setup() {
    const value = Number(this.getAttribute("value") ?? DEFAULT_VALUE);
    const tile = this.closest(".circularBar2");
    const number = this.querySelector(".circularBar2__progress-number");
    const svg = this.querySelector("svg");

    let isAnimating = false;
    let interval;

    tile.addEventListener("mouseover", () => {
      if (isAnimating) return;
      isAnimating = true;

      const duration = parseFloat(getComputedStyle(tile).getPropertyValue("--circularBar2AnimDuration").trim());
      const updateInterval = (duration || DEFAULT_DURATION) / value;
      let counter = 0;

      tile.style.setProperty("--circularBar2Value", value);
      svg.classList.add("active");

      interval = setInterval(() => {
        if (counter >= value) {
          clearInterval(interval);
          return;
        }

        counter += 1;
        number.textContent = `${counter}%`;
      }, updateInterval);

      svg.addEventListener(
        "animationend",
        () => {
          isAnimating = false;
        },
        { once: true }
      );
    });

    tile.addEventListener("mouseleave", () => {
      svg.classList.remove("active");
      void svg.offsetWidth;
      isAnimating = false;
      clearInterval(interval);
      number.textContent = "";
    });
  }
}

defineComponent("circular-bar-2", CircularBar2);
