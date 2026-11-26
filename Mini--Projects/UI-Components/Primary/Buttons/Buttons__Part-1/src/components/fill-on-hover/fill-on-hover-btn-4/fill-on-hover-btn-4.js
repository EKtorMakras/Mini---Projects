import { BaseButton, defineButton } from "../../base/base-button.js";
import markup from "./fill-on-hover-btn-4.html?raw";
import "./fill-on-hover-btn-4.scss";

class FillOnHoverBtn4 extends BaseButton {
  constructor() {
    super(markup);
  }
}

defineButton("fill-on-hover-btn-4", FillOnHoverBtn4);
