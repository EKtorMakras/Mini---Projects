import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./circular-bar-1.html?raw";
import "./circular-bar-1.scss";

const STEP = 5;
const STEP_INTERVAL = 100;

class CircularBar1 extends BaseComponent {
  constructor() {
    super(markup);
  }

  // Hovering the tile simulates an upload from 0 to 100%.
  setup() {
    const tile = this.closest(".circularBar1");
    const bar = this.querySelector(".circularBar1__progress");
    let uploadInProgress = false;

    const updateProgress = (progress) => {
      bar.setAttribute("aria-valuenow", progress);
      bar.style.setProperty("--progress", progress + "%");
    };

    bar.setAttribute("role", "progressbar");
    bar.setAttribute("aria-valuenow", 0);
    bar.setAttribute("aria-live", "polite");

    tile.addEventListener("mouseover", () => {
      if (uploadInProgress) return;

      uploadInProgress = true;
      bar.setAttribute("aria-busy", "true");

      let progress = 0;
      updateProgress(progress);

      const intervalTimer = setInterval(() => {
        progress += STEP;
        updateProgress(progress);

        if (progress === 100) {
          bar.setAttribute("aria-busy", "false");
          clearInterval(intervalTimer);
          uploadInProgress = false;
        }
      }, STEP_INTERVAL);
    });
  }
}

defineComponent("circular-bar-1", CircularBar1);
