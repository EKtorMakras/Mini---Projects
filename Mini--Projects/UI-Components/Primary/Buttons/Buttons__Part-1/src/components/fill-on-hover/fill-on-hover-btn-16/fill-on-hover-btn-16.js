import { BaseButton, defineButton } from "../../base/base-button.js";
import markup from "./fill-on-hover-btn-16.html?raw";
import "./fill-on-hover-btn-16.scss";

class FillOnHoverBtn16 extends BaseButton {
  constructor() {
    super(markup);
  }
}

defineButton("fill-on-hover-btn-16", FillOnHoverBtn16);
