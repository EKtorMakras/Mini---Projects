import { BaseButton, defineButton } from "../../base/base-button.js";
import markup from "./border-btn-6.html?raw";
import "./border-btn-6.scss";

class BorderBtn6 extends BaseButton {
  constructor() {
    super(markup);
  }
}

defineButton("border-btn-6", BorderBtn6);
