import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./toggle-btn-6.html?raw";
import "./toggle-btn-6.scss";

class ToggleBtn6 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("toggle-btn-6", ToggleBtn6);
