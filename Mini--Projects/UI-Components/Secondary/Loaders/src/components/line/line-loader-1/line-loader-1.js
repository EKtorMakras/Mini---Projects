import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./line-loader-1.html?raw";
import "./line-loader-1.scss";

class LineLoader1 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("line-loader-1", LineLoader1);
