import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./toggle-btn-4.html?raw";
import "./toggle-btn-4.scss";

class ToggleBtn4 extends BaseComponent {
  constructor() {
    super(markup);
  }

  setup() {
    const inputToggle = this.querySelector(".toggleBtn4__input");
    const thumb = this.querySelector(".toggleBtn4__thumb");

    const animationName = "toggleBtn4";
    const animations = {
      on: `${animationName}-on 250ms cubic-bezier(0.4, 0, 0.6, 1) forwards`,
      off: `${animationName}-off 250ms cubic-bezier(0.4, 0, 0.6, 1) forwards`,
    };

    inputToggle.addEventListener("change", () => {
      const isChecked = inputToggle.checked;
      thumb.style.animation = isChecked ? animations.on : animations.off;
    });
  }
}

defineComponent("toggle-btn-4", ToggleBtn4);
