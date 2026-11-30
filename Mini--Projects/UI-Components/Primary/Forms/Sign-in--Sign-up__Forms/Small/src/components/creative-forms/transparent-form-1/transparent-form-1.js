import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./transparent-form-1.html?raw";
import "./transparent-form-1.scss";

class TransparentForm1 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("transparent-form-1", TransparentForm1);
