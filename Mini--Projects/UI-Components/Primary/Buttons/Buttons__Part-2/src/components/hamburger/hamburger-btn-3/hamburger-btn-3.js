import { BaseComponent, defineComponent } from "../../base/base-component.js";
import { setupHamburgerButton } from "../hamburger-utils.js";
import markup from "./hamburger-btn-3.html?raw";
import "./hamburger-btn-3.scss";

class HamburgerBtn3 extends BaseComponent {
  constructor() {
    super(markup);
  }

  setup() {
    setupHamburgerButton(this.querySelector("button"));
  }
}

defineComponent("hamburger-btn-3", HamburgerBtn3);
