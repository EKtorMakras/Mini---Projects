import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./bg-text-1.html?raw";
import "./bg-text-1.scss";

class BgText1 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("bg-text-1", BgText1);
