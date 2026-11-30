import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./sliding-form-3.html?raw";
import "./sliding-form-3.scss";

class SlidingForm3 extends BaseComponent {
  constructor() {
    super(markup);
  }

  setup() {
    const container = this.querySelector("#slidingForm3__form-container");
    const signUp = this.querySelector("#slidingForm3__overlay--sign-up");
    const signIn = this.querySelector("#slidingForm3__overlay--sign-in");

    signUp.addEventListener("click", () => container.classList.add("right-panel-active"));
    signIn.addEventListener("click", () => container.classList.remove("right-panel-active"));
  }
}

defineComponent("sliding-form-3", SlidingForm3);
