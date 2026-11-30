import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./sliding-form-2.html?raw";
import "./sliding-form-2.scss";

class SlidingForm2 extends BaseComponent {
  constructor() {
    super(markup);
  }

  setup() {
    const container = this.querySelector("#slidingForm2__form-container");
    const button = this.querySelector(".slidingForm2__form-overlay__btn");

    button.addEventListener("click", () => container.classList.toggle("active"));
  }
}

defineComponent("sliding-form-2", SlidingForm2);
