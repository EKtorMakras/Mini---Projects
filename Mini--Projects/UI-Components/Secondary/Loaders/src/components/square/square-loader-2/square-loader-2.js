import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./square-loader-2.html?raw";
import "./square-loader-2.scss";

class SquareLoader2 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("square-loader-2", SquareLoader2);
