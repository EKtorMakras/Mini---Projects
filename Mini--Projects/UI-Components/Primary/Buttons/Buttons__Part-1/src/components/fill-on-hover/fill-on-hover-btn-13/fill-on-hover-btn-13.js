import { BaseButton, defineButton } from "../../base/base-button.js";
import markup from "./fill-on-hover-btn-13.html?raw";
import "./fill-on-hover-btn-13.scss";

class FillOnHoverBtn13 extends BaseButton {
  constructor() {
    super(markup);
  }
}

defineButton("fill-on-hover-btn-13", FillOnHoverBtn13);
