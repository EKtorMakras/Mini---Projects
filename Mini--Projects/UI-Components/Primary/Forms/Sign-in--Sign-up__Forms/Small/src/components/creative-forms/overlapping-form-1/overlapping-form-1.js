import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./overlapping-form-1.html?raw";
import "./overlapping-form-1.scss";

class OverlappingForm1 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("overlapping-form-1", OverlappingForm1);
