import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./dot-loader-3.html?raw";
import "./dot-loader-3.scss";

class DotLoader3 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("dot-loader-3", DotLoader3);
