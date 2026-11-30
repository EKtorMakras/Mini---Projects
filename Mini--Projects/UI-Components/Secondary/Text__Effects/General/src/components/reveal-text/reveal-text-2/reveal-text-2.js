import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./reveal-text-2.html?raw";
import "./reveal-text-2.scss";

class RevealText2 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("reveal-text-2", RevealText2);
