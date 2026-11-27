import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./dot-loader-1.html?raw";
import "./dot-loader-1.scss";

class DotLoader1 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("dot-loader-1", DotLoader1);
