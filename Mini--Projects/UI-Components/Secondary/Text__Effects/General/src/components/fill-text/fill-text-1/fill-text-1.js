import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./fill-text-1.html?raw";
import "./fill-text-1.scss";

class FillText1 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("fill-text-1", FillText1);
