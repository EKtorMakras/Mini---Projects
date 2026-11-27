import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./square-loader-4.html?raw";
import "./square-loader-4.scss";

class SquareLoader4 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("square-loader-4", SquareLoader4);
