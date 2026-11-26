import { BaseButton, defineButton } from "../../base/base-button.js";
import markup from "./fill-on-hover-btn-9.html?raw";
import "./fill-on-hover-btn-9.scss";

class FillOnHoverBtn9 extends BaseButton {
  constructor() {
    super(markup);
  }
}

defineButton("fill-on-hover-btn-9", FillOnHoverBtn9);
