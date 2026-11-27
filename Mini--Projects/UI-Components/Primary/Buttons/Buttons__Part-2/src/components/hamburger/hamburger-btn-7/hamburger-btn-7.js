import { BaseComponent, defineComponent } from "../../base/base-component.js";
import { setupHamburgerButton } from "../hamburger-utils.js";
import markup from "./hamburger-btn-7.html?raw";
import "./hamburger-btn-7.scss";

class HamburgerBtn7 extends BaseComponent {
  constructor() {
    super(markup);
  }

  setup() {
    setupHamburgerButton(this.querySelector("button"));
  }
}

defineComponent("hamburger-btn-7", HamburgerBtn7);
