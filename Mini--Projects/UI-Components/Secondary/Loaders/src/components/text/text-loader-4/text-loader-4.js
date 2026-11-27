import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./text-loader-4.html?raw";
import "./text-loader-4.scss";

class TextLoader4 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("text-loader-4", TextLoader4);
