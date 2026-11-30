import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./transparent-form-2.html?raw";
import "./transparent-form-2.scss";

class TransparentForm2 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("transparent-form-2", TransparentForm2);
