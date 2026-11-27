import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./circular-loader-6.html?raw";
import "./circular-loader-6.scss";

class CircularLoader6 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("circular-loader-6", CircularLoader6);
