import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./checkbox-btn-3.html?raw";
import "./checkbox-btn-3.scss";

class CheckboxBtn3 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("checkbox-btn-3", CheckboxBtn3);
