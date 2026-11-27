import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./text-loader-3.html?raw";
import "./text-loader-3.scss";

class TextLoader3 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("text-loader-3", TextLoader3);
