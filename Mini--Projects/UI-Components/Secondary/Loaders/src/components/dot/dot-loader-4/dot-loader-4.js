import { BaseComponent, defineComponent } from "../../base/base-component.js";
import { createSpans } from "../../utils.js";
import markup from "./dot-loader-4.html?raw";
import "./dot-loader-4.scss";

class DotLoader4 extends BaseComponent {
  constructor() {
    super(markup);
  }

  setup() {
    createSpans(this.querySelector(".dotLoader4__loader"), "dotLoader4", 8);
  }
}

defineComponent("dot-loader-4", DotLoader4);
