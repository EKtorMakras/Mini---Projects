import { BaseButton, defineButton } from "../../base/base-button.js";
import markup from "./fill-on-hover-btn-10.html?raw";
import "./fill-on-hover-btn-10.scss";

class FillOnHoverBtn10 extends BaseButton {
  constructor() {
    super(markup);
  }
}

defineButton("fill-on-hover-btn-10", FillOnHoverBtn10);
