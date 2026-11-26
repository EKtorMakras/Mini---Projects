import { BaseButton, defineButton } from "../../base/base-button.js";
import markup from "./fill-on-hover-btn-6.html?raw";
import "./fill-on-hover-btn-6.scss";

class FillOnHoverBtn6 extends BaseButton {
  constructor() {
    super(markup);
  }
}

defineButton("fill-on-hover-btn-6", FillOnHoverBtn6);
