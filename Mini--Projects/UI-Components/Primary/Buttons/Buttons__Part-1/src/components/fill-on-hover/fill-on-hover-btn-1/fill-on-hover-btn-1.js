import { BaseButton, defineButton } from "../../base/base-button.js";
import markup from "./fill-on-hover-btn-1.html?raw";
import "./fill-on-hover-btn-1.scss";

class FillOnHoverBtn1 extends BaseButton {
  constructor() {
    super(markup);
  }
}

defineButton("fill-on-hover-btn-1", FillOnHoverBtn1);
