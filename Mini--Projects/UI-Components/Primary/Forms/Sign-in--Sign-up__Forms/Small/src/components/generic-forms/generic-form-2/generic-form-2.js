import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./generic-form-2.html?raw";
import "./generic-form-2.scss";

class GenericForm2 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("generic-form-2", GenericForm2);
