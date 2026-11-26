import { BaseButton, defineButton } from "../../base/base-button.js";
import markup from "./three-d-btn-2.html?raw";
import "./three-d-btn-2.scss";

class ThreeDBtn2 extends BaseButton {
  constructor() {
    super(markup);
  }
}

defineButton("three-d-btn-2", ThreeDBtn2);
