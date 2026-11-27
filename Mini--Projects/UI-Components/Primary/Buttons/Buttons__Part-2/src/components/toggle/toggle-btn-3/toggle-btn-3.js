import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./toggle-btn-3.html?raw";
import "./toggle-btn-3.scss";

class ToggleBtn3 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("toggle-btn-3", ToggleBtn3);
