import { BaseButton, defineButton } from "../../base/base-button.js";
import markup from "./border-btn-3.html?raw";
import "./border-btn-3.scss";

class BorderBtn3 extends BaseButton {
  constructor() {
    super(markup);
  }
}

defineButton("border-btn-3", BorderBtn3);
