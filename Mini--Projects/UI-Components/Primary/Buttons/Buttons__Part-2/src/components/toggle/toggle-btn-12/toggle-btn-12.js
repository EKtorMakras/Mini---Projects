import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./toggle-btn-12.html?raw";
import "./toggle-btn-12.scss";

class ToggleBtn12 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("toggle-btn-12", ToggleBtn12);
