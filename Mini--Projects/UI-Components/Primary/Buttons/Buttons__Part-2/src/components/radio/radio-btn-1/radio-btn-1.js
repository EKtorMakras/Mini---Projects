import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./radio-btn-1.html?raw";
import "./radio-btn-1.scss";

class RadioBtn1 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("radio-btn-1", RadioBtn1);
