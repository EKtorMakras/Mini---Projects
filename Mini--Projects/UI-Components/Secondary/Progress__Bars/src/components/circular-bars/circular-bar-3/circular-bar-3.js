import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./circular-bar-3.html?raw";
import "./circular-bar-3.scss";

const DEFAULT_VALUE = 90;

class CircularBar3 extends BaseComponent {
  constructor() {
    super(markup);
  }

  // value="90": the percentage the bar fills to on hover.
  setup() {
    const value = Number(this.getAttribute("value") ?? DEFAULT_VALUE);
    const tile = this.closest(".circularBar3");
    const progress = this.querySelector(".circularBar3__progress");
    const valueText = this.querySelector(".circularBar3__number-value");
    let isAnimating = false;

    progress.addEventListener("animationend", () => {
      isAnimating = false;
    });

    tile.addEventListener("mouseover", () => {
      if (isAnimating) return;

      isAnimating = true;
      progress.style.setProperty("--circularBar3Value", value);
      progress.classList.add("animate");
      valueText.textContent = value;
    });

    tile.addEventListener("mouseleave", () => {
      if (!isAnimating) return;

      progress.classList.remove("animate");
      // Reflow so the animation restarts on the next hover.
      void progress.offsetWidth;
      isAnimating = false;
    });
  }
}

defineComponent("circular-bar-3", CircularBar3);
