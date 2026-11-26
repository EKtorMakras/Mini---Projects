import { BaseButton, defineButton } from "../../base/base-button.js";
import markup from "./fill-on-hover-btn-15.html?raw";
import "./fill-on-hover-btn-15.scss";

class FillOnHoverBtn15 extends BaseButton {
  constructor() {
    super(markup);
  }
}

defineButton("fill-on-hover-btn-15", FillOnHoverBtn15);
