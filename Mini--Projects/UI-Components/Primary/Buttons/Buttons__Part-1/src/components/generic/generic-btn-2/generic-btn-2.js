import { BaseButton, defineButton } from "../../base/base-button.js";
import markup from "./generic-btn-2.html?raw";
import "./generic-btn-2.scss";

class GenericBtn2 extends BaseButton {
  constructor() {
    super(markup);
  }
}

defineButton("generic-btn-2", GenericBtn2);
