import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./example-1.html?raw";
import "./example-1.scss";

class Example1 extends BaseComponent {
  constructor() {
    super(markup);
  }

  // Optional: demos without JavaScript leave setup() out.
  setup() {
    const button = this.querySelector(".example1__btn");

    button.addEventListener("click", () => {
      const isPressed = button.getAttribute("aria-pressed") === "true";
      button.setAttribute("aria-pressed", String(!isPressed));
    });
  }
}

defineComponent("example-1", Example1);
