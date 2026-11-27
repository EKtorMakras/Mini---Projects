import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./text-loader-1.html?raw";
import "./text-loader-1.scss";

class TextLoader1 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("text-loader-1", TextLoader1);
