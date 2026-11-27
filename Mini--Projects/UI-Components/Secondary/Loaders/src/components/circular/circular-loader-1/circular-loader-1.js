import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./circular-loader-1.html?raw";
import "./circular-loader-1.scss";

class CircularLoader1 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("circular-loader-1", CircularLoader1);
