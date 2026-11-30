import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./creative-text-1.html?raw";
import "./creative-text-1.scss";

class CreativeText1 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("creative-text-1", CreativeText1);
