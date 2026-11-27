import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./checkbox-btn-6.html?raw";
import "./checkbox-btn-6.scss";

class CheckboxBtn6 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("checkbox-btn-6", CheckboxBtn6);
