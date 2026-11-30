import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./sliding-form-1.html?raw";
import "./sliding-form-1.scss";

class SlidingForm1 extends BaseComponent {
  constructor() {
    super(markup);
  }

  setup() {
    const container = this.querySelector("#slidingForm1__form-container");

    this.querySelectorAll(".slidingForm1__form-link").forEach((link) => {
      link.addEventListener("click", () => container.classList.toggle("active"));
    });
  }
}

defineComponent("sliding-form-1", SlidingForm1);
