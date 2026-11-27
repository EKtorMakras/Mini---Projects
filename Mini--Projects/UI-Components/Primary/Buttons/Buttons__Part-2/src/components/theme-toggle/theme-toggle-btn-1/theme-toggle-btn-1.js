import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./theme-toggle-btn-1.html?raw";
import "./theme-toggle-btn-1.scss";

class ThemeToggleBtn1 extends BaseComponent {
  constructor() {
    super(markup);
  }

  setup() {
    const button = this.querySelector(".themeToggleBtn1__btn");

    button.addEventListener("click", () => {
      button.classList.toggle("themeToggleBtn1--dark-mode");
    });
  }
}

defineComponent("theme-toggle-btn-1", ThemeToggleBtn1);
