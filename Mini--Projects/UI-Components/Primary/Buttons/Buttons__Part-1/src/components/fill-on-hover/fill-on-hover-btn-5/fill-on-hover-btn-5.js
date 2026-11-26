import { BaseButton, defineButton } from "../../base/base-button.js";
import markup from "./fill-on-hover-btn-5.html?raw";
import "./fill-on-hover-btn-5.scss";

class FillOnHoverBtn5 extends BaseButton {
  constructor() {
    super(markup);
  }
}

defineButton("fill-on-hover-btn-5", FillOnHoverBtn5);
