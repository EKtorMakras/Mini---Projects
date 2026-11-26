import { BaseButton, defineButton } from "../../base/base-button.js";
import markup from "./fill-on-hover-btn-8.html?raw";
import "./fill-on-hover-btn-8.scss";

class FillOnHoverBtn8 extends BaseButton {
  constructor() {
    super(markup);
  }
}

defineButton("fill-on-hover-btn-8", FillOnHoverBtn8);
