import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./radio-btn-2.html?raw";
import "./radio-btn-2.scss";

class RadioBtn2 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("radio-btn-2", RadioBtn2);
