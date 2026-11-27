import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./radio-btn-6.html?raw";
import "./radio-btn-6.scss";

class RadioBtn6 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("radio-btn-6", RadioBtn6);
