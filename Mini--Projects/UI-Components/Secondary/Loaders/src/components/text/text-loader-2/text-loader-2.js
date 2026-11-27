import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./text-loader-2.html?raw";
import "./text-loader-2.scss";

class TextLoader2 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("text-loader-2", TextLoader2);
