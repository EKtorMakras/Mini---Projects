import { BaseButton, defineButton } from "../../base/base-button.js";
import markup from "./ripple-btn-3.html?raw";
import "./ripple-btn-3.scss";

class RippleBtn3 extends BaseButton {
  constructor() {
    super(markup);
  }

  setup(button) {
    button.addEventListener("pointerdown", (event) => {
      const rect = button.getBoundingClientRect();

      button.style.setProperty("--x", `${event.clientX - rect.left}px`);
      button.style.setProperty("--y", `${event.clientY - rect.top}px`);
      button.classList.remove("pulse");
      // Restart the animation even when the button is clicked again before it ends.
      void button.offsetWidth;
      button.classList.add("pulse");
    });

    button.addEventListener("animationend", () => {
      button.classList.remove("pulse");
    });
  }
}

defineButton("ripple-btn-3", RippleBtn3);
