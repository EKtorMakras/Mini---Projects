import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./circular-loader-5.html?raw";
import "./circular-loader-5.scss";

class CircularLoader5 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("circular-loader-5", CircularLoader5);
