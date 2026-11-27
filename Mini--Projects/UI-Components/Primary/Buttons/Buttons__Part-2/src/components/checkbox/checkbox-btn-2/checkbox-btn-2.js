import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./checkbox-btn-2.html?raw";
import "./checkbox-btn-2.scss";

class CheckboxBtn2 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("checkbox-btn-2", CheckboxBtn2);
