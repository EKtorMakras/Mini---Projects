import { BaseButton, defineButton } from "../../base/base-button.js";
import markup from "./three-d-btn-1.html?raw";
import "./three-d-btn-1.scss";

class ThreeDBtn1 extends BaseButton {
  constructor() {
    super(markup);
  }
}

defineButton("three-d-btn-1", ThreeDBtn1);
