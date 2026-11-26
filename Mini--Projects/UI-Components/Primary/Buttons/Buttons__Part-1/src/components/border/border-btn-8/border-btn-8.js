import { BaseButton, defineButton } from "../../base/base-button.js";
import markup from "./border-btn-8.html?raw";
import "./border-btn-8.scss";

class BorderBtn8 extends BaseButton {
  constructor() {
    super(markup);
  }
}

defineButton("border-btn-8", BorderBtn8);
