import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./radio-btn-5.html?raw";
import "./radio-btn-5.scss";

class RadioBtn5 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("radio-btn-5", RadioBtn5);
