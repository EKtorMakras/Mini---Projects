import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./toggle-btn-10.html?raw";
import "./toggle-btn-10.scss";

class ToggleBtn10 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("toggle-btn-10", ToggleBtn10);
