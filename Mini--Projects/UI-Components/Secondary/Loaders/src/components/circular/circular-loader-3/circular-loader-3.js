import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./circular-loader-3.html?raw";
import "./circular-loader-3.scss";

class CircularLoader3 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("circular-loader-3", CircularLoader3);
