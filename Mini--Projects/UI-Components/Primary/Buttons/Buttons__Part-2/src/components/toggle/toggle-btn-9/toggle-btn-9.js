import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./toggle-btn-9.html?raw";
import "./toggle-btn-9.scss";

class ToggleBtn9 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("toggle-btn-9", ToggleBtn9);
