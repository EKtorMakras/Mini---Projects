import { BaseButton, defineButton } from "../../base/base-button.js";
import markup from "./fill-on-hover-btn-7.html?raw";
import "./fill-on-hover-btn-7.scss";

class FillOnHoverBtn7 extends BaseButton {
  constructor() {
    super(markup);
  }
}

defineButton("fill-on-hover-btn-7", FillOnHoverBtn7);
