import { BaseComponent, defineComponent } from "../../base/base-component.js";
import { createSpans } from "../../utils.js";
import markup from "./circular-loader-8.html?raw";
import "./circular-loader-8.scss";

class CircularLoader8 extends BaseComponent {
  constructor() {
    super(markup);
  }

  setup() {
    createSpans(this.querySelector(".circularLoader8__loader"), "circularLoader8", 20);
  }
}

defineComponent("circular-loader-8", CircularLoader8);
