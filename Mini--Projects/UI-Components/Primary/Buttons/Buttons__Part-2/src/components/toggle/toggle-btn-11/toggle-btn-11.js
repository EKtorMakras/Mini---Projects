import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./toggle-btn-11.html?raw";
import "./toggle-btn-11.scss";

class ToggleBtn11 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("toggle-btn-11", ToggleBtn11);
