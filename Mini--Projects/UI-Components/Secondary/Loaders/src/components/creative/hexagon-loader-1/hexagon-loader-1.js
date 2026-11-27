import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./hexagon-loader-1.html?raw";
import "./hexagon-loader-1.scss";

class HexagonLoader1 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("hexagon-loader-1", HexagonLoader1);
