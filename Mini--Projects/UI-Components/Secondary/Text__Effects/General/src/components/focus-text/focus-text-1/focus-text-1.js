import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./focus-text-1.html?raw";
import "./focus-text-1.scss";

class FocusText1 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("focus-text-1", FocusText1);
