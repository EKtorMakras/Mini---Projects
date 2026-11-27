import { BaseComponent, defineComponent } from "../../base/base-component.js";
import { setupHamburgerButton } from "../hamburger-utils.js";
import markup from "./hamburger-btn-10.html?raw";
import "./hamburger-btn-10.scss";

class HamburgerBtn10 extends BaseComponent {
  constructor() {
    super(markup);
  }

  setup() {
    const button = this.querySelector(".hamburgerBtn10__btn");
    const lines = this.querySelectorAll(".hamburgerBtn10__line");

    const animations = {
      open: "hamburgerBtn10-to-open 1s forwards",
      close: "hamburgerBtn10-to-close 1s forwards",
    };

    // Registered first, so the listener below already sees the new aria-expanded value.
    setupHamburgerButton(button);

    let hasBeenClicked = false;

    button.addEventListener("click", () => {
      const isExpanded = button.getAttribute("aria-expanded") === "true";

      if (!isExpanded && hasBeenClicked) {
        lines.forEach((line) => {
          line.style.animation = animations.open;
        });
      }

      if (isExpanded) {
        lines.forEach((line) => {
          line.style.animation = animations.close;
        });
      }

      hasBeenClicked = true;
    });
  }
}

defineComponent("hamburger-btn-10", HamburgerBtn10);
