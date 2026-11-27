import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./square-loader-3.html?raw";
import "./square-loader-3.scss";

class SquareLoader3 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("square-loader-3", SquareLoader3);
