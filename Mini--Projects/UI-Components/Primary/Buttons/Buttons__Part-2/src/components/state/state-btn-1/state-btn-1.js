import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./state-btn-1.html?raw";

class StateBtn1 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("state-btn-1", StateBtn1);
