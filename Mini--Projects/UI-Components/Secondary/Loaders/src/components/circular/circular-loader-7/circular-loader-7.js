import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./circular-loader-7.html?raw";
import "./circular-loader-7.scss";

class CircularLoader7 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("circular-loader-7", CircularLoader7);
