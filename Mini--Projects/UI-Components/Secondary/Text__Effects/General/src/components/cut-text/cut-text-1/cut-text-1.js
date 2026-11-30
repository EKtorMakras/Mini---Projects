import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./cut-text-1.html?raw";
import "./cut-text-1.scss";

class CutText1 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("cut-text-1", CutText1);
