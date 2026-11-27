import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./checkbox-btn-7.html?raw";
import "./checkbox-btn-7.scss";

class CheckboxBtn7 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("checkbox-btn-7", CheckboxBtn7);
