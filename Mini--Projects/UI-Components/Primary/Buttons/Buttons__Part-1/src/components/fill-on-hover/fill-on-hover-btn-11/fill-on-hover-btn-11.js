import { BaseButton, defineButton } from "../../base/base-button.js";
import markup from "./fill-on-hover-btn-11.html?raw";
import "./fill-on-hover-btn-11.scss";

class FillOnHoverBtn11 extends BaseButton {
  constructor() {
    super(markup);
  }

  setup(button) {
    button.addEventListener("pointerenter", (event) => {
      const rect = button.getBoundingClientRect();

      button.style.setProperty("--xPos", `${event.clientX - rect.left}px`);
      button.style.setProperty("--yPos", `${event.clientY - rect.top}px`);
    });
  }
}

defineButton("fill-on-hover-btn-11", FillOnHoverBtn11);
