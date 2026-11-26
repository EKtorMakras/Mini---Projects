import { BaseButton, defineButton } from "../../base/base-button.js";
import markup from "./border-btn-9.html?raw";
import "./border-btn-9.scss";

class BorderBtn9 extends BaseButton {
  constructor() {
    super(markup);
  }
}

defineButton("border-btn-9", BorderBtn9);
