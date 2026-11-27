import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./next-prev-btn-1.html?raw";
import "./next-prev-btn-1.scss";

class NextPrevBtn1 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("next-prev-btn-1", NextPrevBtn1);
