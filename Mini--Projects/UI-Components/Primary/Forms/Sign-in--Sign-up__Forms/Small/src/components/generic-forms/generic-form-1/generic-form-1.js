import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./generic-form-1.html?raw";
import "./generic-form-1.scss";

class GenericForm1 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("generic-form-1", GenericForm1);
