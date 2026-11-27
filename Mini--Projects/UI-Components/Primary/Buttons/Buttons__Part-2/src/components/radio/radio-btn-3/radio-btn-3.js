import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./radio-btn-3.html?raw";
import "./radio-btn-3.scss";

class RadioBtn3 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("radio-btn-3", RadioBtn3);
