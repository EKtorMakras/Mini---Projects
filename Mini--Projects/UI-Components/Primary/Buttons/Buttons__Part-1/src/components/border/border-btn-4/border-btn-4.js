import { BaseButton, defineButton } from "../../base/base-button.js";
import markup from "./border-btn-4.html?raw";
import "./border-btn-4.scss";

class BorderBtn4 extends BaseButton {
  constructor() {
    super(markup);
  }
}

defineButton("border-btn-4", BorderBtn4);
