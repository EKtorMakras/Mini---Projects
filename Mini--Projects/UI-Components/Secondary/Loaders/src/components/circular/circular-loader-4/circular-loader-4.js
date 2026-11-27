import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./circular-loader-4.html?raw";
import "./circular-loader-4.scss";

class CircularLoader4 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("circular-loader-4", CircularLoader4);
