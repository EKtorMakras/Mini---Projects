import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./hamburger-btn-8.html?raw";
import "./hamburger-btn-8.scss";

class HamburgerBtn8 extends BaseComponent {
  constructor() {
    super(markup);
  }

  setup() {
    const button = this.querySelector(".hamburgerBtn8__btn");

    button.addEventListener("click", () => {
      button.querySelectorAll(".rectangle").forEach((rectangle) => {
        rectangle.classList.toggle("open");
      });
    });
  }
}

defineComponent("hamburger-btn-8", HamburgerBtn8);
