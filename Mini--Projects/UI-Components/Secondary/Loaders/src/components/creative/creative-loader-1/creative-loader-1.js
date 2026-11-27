import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./creative-loader-1.html?raw";
import "./creative-loader-1.scss";

class CreativeLoader1 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("creative-loader-1", CreativeLoader1);
