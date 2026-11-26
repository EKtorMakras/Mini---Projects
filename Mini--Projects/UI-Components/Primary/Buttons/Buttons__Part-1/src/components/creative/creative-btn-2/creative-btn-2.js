import { BaseButton, defineButton } from "../../base/base-button.js";
import markup from "./creative-btn-2.html?raw";
import "./creative-btn-2.scss";

class CreativeBtn2 extends BaseButton {
  constructor() {
    super(markup);
  }
}

defineButton("creative-btn-2", CreativeBtn2);
