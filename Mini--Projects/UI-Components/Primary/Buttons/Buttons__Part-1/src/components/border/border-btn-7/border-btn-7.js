import { BaseButton, defineButton } from "../../base/base-button.js";
import markup from "./border-btn-7.html?raw";
import "./border-btn-7.scss";

class BorderBtn7 extends BaseButton {
  constructor() {
    super(markup);
  }
}

defineButton("border-btn-7", BorderBtn7);
