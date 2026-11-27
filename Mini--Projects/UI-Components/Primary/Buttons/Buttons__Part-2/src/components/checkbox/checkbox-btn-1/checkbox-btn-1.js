import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./checkbox-btn-1.html?raw";
import "./checkbox-btn-1.scss";

class CheckboxBtn1 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("checkbox-btn-1", CheckboxBtn1);
