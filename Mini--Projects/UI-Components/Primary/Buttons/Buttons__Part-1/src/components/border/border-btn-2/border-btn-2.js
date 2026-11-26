import { BaseButton, defineButton } from "../../base/base-button.js";
import markup from "./border-btn-2.html?raw";
import "./border-btn-2.scss";

class BorderBtn2 extends BaseButton {
  constructor() {
    super(markup);
  }
}

defineButton("border-btn-2", BorderBtn2);
