import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./hamburger-btn-2.html?raw";
import "./hamburger-btn-2.scss";

class HamburgerBtn2 extends BaseComponent {
  constructor() {
    super(markup);
  }

  setup() {
    const button = this.querySelector(".hamburgerBtn2__btn");

    button.addEventListener("click", () => {
      button.classList.toggle("active");

      button.querySelectorAll(".hamburgerBtn2__line").forEach((line) => {
        line.classList.toggle("active");
      });
    });
  }
}

defineComponent("hamburger-btn-2", HamburgerBtn2);
