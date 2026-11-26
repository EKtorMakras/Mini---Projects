import { BaseButton, defineButton } from "../base/base-button.js";
import markup from "./x-button.html?raw";
import "./x-button.scss";

export class XButton extends BaseButton {
  static markup = markup;
}

defineButton("x-button", XButton);
