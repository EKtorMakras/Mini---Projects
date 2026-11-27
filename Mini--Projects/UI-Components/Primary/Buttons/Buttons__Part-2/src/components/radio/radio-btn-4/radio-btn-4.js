import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./radio-btn-4.html?raw";
import "./radio-btn-4.scss";

class RadioBtn4 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("radio-btn-4", RadioBtn4);
