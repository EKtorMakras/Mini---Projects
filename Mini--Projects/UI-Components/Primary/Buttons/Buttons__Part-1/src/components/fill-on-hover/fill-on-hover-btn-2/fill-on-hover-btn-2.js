import { BaseButton, defineButton } from "../../base/base-button.js";
import markup from "./fill-on-hover-btn-2.html?raw";
import "./fill-on-hover-btn-2.scss";

class FillOnHoverBtn2 extends BaseButton {
  constructor() {
    super(markup);
  }
}

defineButton("fill-on-hover-btn-2", FillOnHoverBtn2);
