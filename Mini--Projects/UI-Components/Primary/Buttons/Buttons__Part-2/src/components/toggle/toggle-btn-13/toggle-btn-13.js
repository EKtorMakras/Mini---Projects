import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./toggle-btn-13.html?raw";
import "./toggle-btn-13.scss";

class ToggleBtn13 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("toggle-btn-13", ToggleBtn13);
