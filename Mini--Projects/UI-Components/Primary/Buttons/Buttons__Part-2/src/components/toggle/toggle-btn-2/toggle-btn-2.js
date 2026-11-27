import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./toggle-btn-2.html?raw";
import "./toggle-btn-2.scss";

class ToggleBtn2 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("toggle-btn-2", ToggleBtn2);
