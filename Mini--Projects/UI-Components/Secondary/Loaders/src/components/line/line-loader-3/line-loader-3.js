import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./line-loader-3.html?raw";
import "./line-loader-3.scss";

class LineLoader3 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("line-loader-3", LineLoader3);
