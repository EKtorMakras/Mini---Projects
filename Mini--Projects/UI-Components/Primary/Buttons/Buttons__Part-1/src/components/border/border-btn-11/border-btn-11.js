import { BaseButton, defineButton } from "../../base/base-button.js";
import markup from "./border-btn-11.html?raw";
import "./border-btn-11.scss";

class BorderBtn11 extends BaseButton {
  constructor() {
    super(markup);
  }
}

defineButton("border-btn-11", BorderBtn11);
