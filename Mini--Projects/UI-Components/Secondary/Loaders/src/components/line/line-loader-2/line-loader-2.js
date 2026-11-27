import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./line-loader-2.html?raw";
import "./line-loader-2.scss";

class LineLoader2 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("line-loader-2", LineLoader2);
