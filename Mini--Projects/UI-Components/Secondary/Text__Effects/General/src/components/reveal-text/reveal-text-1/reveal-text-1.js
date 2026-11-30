import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./reveal-text-1.html?raw";
import "./reveal-text-1.scss";

class RevealText1 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("reveal-text-1", RevealText1);
