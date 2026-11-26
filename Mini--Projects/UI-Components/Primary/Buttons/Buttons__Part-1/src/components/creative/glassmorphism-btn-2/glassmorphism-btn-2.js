import { BaseButton, defineButton } from "../../base/base-button.js";
import markup from "./glassmorphism-btn-2.html?raw";
import "./glassmorphism-btn-2.scss";

class GlassmorphismBtn2 extends BaseButton {
  constructor() {
    super(markup);
  }

  setup(button) {
    button.addEventListener("pointermove", (event) => {
      const rect = button.getBoundingClientRect();

      button.style.setProperty("--glassmorphismBtn2-x-motion", `${event.clientX - rect.left - rect.width / 2}px`);
      button.style.setProperty("--glassmorphismBtn2-y-motion", `${event.clientY - rect.top - rect.height / 2}px`);
    });
  }
}

defineButton("glassmorphism-btn-2", GlassmorphismBtn2);
