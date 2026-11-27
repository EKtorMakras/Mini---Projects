import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./toggle-btn-7.html?raw";
import "./toggle-btn-7.scss";

class ToggleBtn7 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("toggle-btn-7", ToggleBtn7);
