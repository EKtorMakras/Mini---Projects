import { BaseComponent, defineComponent } from "../../base/base-component.js";
import { setupHamburgerButton } from "../hamburger-utils.js";
import markup from "./hamburger-btn-4.html?raw";
import "./hamburger-btn-4.scss";

class HamburgerBtn4 extends BaseComponent {
  constructor() {
    super(markup);
  }

  setup() {
    setupHamburgerButton(this.querySelector("button"));
  }
}

defineComponent("hamburger-btn-4", HamburgerBtn4);
