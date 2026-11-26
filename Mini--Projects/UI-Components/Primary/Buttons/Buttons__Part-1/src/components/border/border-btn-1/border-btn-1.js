import { BaseButton, defineButton } from "../../base/base-button.js";
import markup from "./border-btn-1.html?raw";
import "./border-btn-1.scss";

class BorderBtn1 extends BaseButton {
  constructor() {
    super(markup);
  }
}

defineButton("border-btn-1", BorderBtn1);
