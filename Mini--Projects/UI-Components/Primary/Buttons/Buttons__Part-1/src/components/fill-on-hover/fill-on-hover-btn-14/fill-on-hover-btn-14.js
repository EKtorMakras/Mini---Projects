import { BaseButton, defineButton } from "../../base/base-button.js";
import markup from "./fill-on-hover-btn-14.html?raw";
import "./fill-on-hover-btn-14.scss";

class FillOnHoverBtn14 extends BaseButton {
  constructor() {
    super(markup);
  }
}

defineButton("fill-on-hover-btn-14", FillOnHoverBtn14);
