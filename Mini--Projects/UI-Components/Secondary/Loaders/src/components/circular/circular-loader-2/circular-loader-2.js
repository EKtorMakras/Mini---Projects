import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./circular-loader-2.html?raw";
import "./circular-loader-2.scss";

class CircularLoader2 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("circular-loader-2", CircularLoader2);
