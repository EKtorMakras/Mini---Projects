import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./line-bar-3.html?raw";
import "./line-bar-3.scss";

const TARGET_VALUE = 100;
const STEP_INTERVAL = 50;

class LineBar3 extends BaseComponent {
  constructor() {
    super(markup);
  }

  setup() {
    const tile = this.closest(".lineBar3");
    const fill = this.querySelector(".lineBar3__progress--fill");
    const text = this.querySelector(".lineBar3__progress--text");
    const stages = text.dataset.stages
      .split(", ")
      .map((stage) => stage.split(":"))
      .sort((stageA, stageB) => stageB[0] - stageA[0]);

    let progressValue = 0;
    let progressInterval;

    const updateProgressBar = (value) => {
      const rounded = Math.round(value);
      const activeStage = stages.find((stage) => rounded >= stage[0]);
      fill.style.width = `${rounded}%`;
      text.textContent = activeStage[0] === "100" ? activeStage[1] : `${activeStage[1]}...`;
    };

    tile.addEventListener("mouseover", () => {
      clearInterval(progressInterval);
      text.classList.add("show");

      progressInterval = setInterval(() => {
        if (progressValue < TARGET_VALUE) progressValue++;
        else if (progressValue > TARGET_VALUE) progressValue--;
        else clearInterval(progressInterval);

        updateProgressBar(progressValue);
      }, STEP_INTERVAL);
    });

    tile.addEventListener("mouseleave", () => {
      clearInterval(progressInterval);
      progressValue = 0;
      fill.style.width = "0%";
      text.textContent = "";
      text.classList.remove("show");
    });
  }
}

defineComponent("line-bar-3", LineBar3);
