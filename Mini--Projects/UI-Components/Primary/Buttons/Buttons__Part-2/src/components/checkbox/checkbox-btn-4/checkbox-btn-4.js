import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./checkbox-btn-4.html?raw";
import "./checkbox-btn-4.scss";

class CheckboxBtn4 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("checkbox-btn-4", CheckboxBtn4);
