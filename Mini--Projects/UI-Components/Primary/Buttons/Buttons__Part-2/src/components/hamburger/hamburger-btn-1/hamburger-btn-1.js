import { BaseComponent, defineComponent } from "../../base/base-component.js";
import { setupHamburgerButton } from "../hamburger-utils.js";
import markup from "./hamburger-btn-1.html?raw";
import "./hamburger-btn-1.scss";

class HamburgerBtn1 extends BaseComponent {
  constructor() {
    super(markup);
  }

  setup() {
    setupHamburgerButton(this.querySelector("button"));
  }
}

defineComponent("hamburger-btn-1", HamburgerBtn1);
