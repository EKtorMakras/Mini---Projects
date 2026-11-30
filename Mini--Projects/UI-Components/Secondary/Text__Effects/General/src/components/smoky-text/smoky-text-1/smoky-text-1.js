import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./smoky-text-1.html?raw";
import "./smoky-text-1.scss";

class SmokyText1 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("smoky-text-1", SmokyText1);
