import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./checkbox-btn-5.html?raw";
import "./checkbox-btn-5.scss";

class CheckboxBtn5 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("checkbox-btn-5", CheckboxBtn5);
