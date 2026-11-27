import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./toggle-btn-5.html?raw";
import "./toggle-btn-5.scss";

class ToggleBtn5 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("toggle-btn-5", ToggleBtn5);
