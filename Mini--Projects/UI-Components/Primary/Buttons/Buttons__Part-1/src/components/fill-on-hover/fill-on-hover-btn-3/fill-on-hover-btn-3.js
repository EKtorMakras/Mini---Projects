import { BaseButton, defineButton } from "../../base/base-button.js";
import markup from "./fill-on-hover-btn-3.html?raw";
import "./fill-on-hover-btn-3.scss";

class FillOnHoverBtn3 extends BaseButton {
  constructor() {
    super(markup);
  }
}

defineButton("fill-on-hover-btn-3", FillOnHoverBtn3);
