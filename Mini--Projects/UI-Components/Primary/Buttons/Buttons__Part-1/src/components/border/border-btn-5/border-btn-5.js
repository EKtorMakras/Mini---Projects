import { BaseButton, defineButton } from "../../base/base-button.js";
import markup from "./border-btn-5.html?raw";
import "./border-btn-5.scss";

class BorderBtn5 extends BaseButton {
  constructor() {
    super(markup);
  }
}

defineButton("border-btn-5", BorderBtn5);
