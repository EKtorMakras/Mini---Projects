import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./toggle-btn-8.html?raw";
import "./toggle-btn-8.scss";

class ToggleBtn8 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("toggle-btn-8", ToggleBtn8);
