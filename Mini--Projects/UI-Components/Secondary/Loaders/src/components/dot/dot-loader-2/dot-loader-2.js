import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./dot-loader-2.html?raw";
import "./dot-loader-2.scss";

class DotLoader2 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("dot-loader-2", DotLoader2);
