import { BaseComponent, defineComponent } from "../../base/base-component.js";
import { setupHamburgerButton } from "../hamburger-utils.js";
import markup from "./hamburger-btn-5.html?raw";
import "./hamburger-btn-5.scss";

class HamburgerBtn5 extends BaseComponent {
  constructor() {
    super(markup);
  }

  setup() {
    setupHamburgerButton(this.querySelector("button"));
  }
}

defineComponent("hamburger-btn-5", HamburgerBtn5);
