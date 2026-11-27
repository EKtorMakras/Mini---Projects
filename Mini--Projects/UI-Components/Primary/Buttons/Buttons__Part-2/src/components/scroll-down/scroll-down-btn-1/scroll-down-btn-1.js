import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./scroll-down-btn-1.html?raw";
import "./scroll-down-btn-1.scss";

class ScrollDownBtn1 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("scroll-down-btn-1", ScrollDownBtn1);
