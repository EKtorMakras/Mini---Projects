import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./square-loader-1.html?raw";
import "./square-loader-1.scss";

class SquareLoader1 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("square-loader-1", SquareLoader1);
