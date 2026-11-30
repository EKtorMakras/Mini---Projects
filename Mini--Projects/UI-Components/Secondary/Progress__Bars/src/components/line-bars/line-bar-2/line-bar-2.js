import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./line-bar-2.html?raw";
import "./line-bar-2.scss";

const HOVER_VALUE = 70;

class LineBar2 extends BaseComponent {
  constructor() {
    super(markup);
  }

  setup() {
    const tile = this.closest(".lineBar2");
    const fill = this.querySelector(".lineBar2__progress--fill");
    const text = this.querySelector(".lineBar2__progress--text");

    const updateProgressBar = (value) => {
      const rounded = Math.round(value);
      fill.style.width = `${rounded}%`;
      text.textContent = `${rounded}%`;
    };

    tile.addEventListener("mouseover", () => updateProgressBar(HOVER_VALUE));
    tile.addEventListener("mouseleave", () => updateProgressBar(0));
  }
}

defineComponent("line-bar-2", LineBar2);
