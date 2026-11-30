import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./line-bar-1.html?raw";
import "./line-bar-1.scss";

const ANIMATION_DELAY = 500;

class LineBar1 extends BaseComponent {
  constructor() {
    super(markup);
  }

  // The whole demo tile (.lineBar1) starts and resets the bar on hover.
  setup() {
    const tile = this.closest(".lineBar1");
    const progress = this.querySelector(".lineBar1__progress-done");
    let progressTimeout;

    tile.addEventListener("mouseover", () => {
      progressTimeout = setTimeout(() => {
        progress.style.width = progress.getAttribute("data-done") + "%";
        progress.style.opacity = 1;
      }, ANIMATION_DELAY);
    });

    tile.addEventListener("mouseleave", () => {
      clearTimeout(progressTimeout);
      progress.style.width = "0%";
      progress.style.opacity = 0;
    });
  }
}

defineComponent("line-bar-1", LineBar1);
