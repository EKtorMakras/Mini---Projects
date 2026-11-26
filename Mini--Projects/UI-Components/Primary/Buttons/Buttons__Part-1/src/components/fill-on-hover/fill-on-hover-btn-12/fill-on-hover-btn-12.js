import { BaseButton, defineButton } from "../../base/base-button.js";
import markup from "./fill-on-hover-btn-12.html?raw";
import "./fill-on-hover-btn-12.scss";

class FillOnHoverBtn12 extends BaseButton {
  constructor() {
    super(markup);
  }
}

defineButton("fill-on-hover-btn-12", FillOnHoverBtn12);
