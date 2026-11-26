import { BaseButton, defineButton } from "../../base/base-button.js";
import markup from "./creative-btn-1.html?raw";
import "./creative-btn-1.scss";

class CreativeBtn1 extends BaseButton {
  constructor() {
    super(markup);
  }
}

defineButton("creative-btn-1", CreativeBtn1);
