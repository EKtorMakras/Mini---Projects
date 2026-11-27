import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./toggle-btn-1.html?raw";
import "./toggle-btn-1.scss";

class ToggleBtn1 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("toggle-btn-1", ToggleBtn1);
