import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./next-prev-btn-2.html?raw";
import "./next-prev-btn-2.scss";

class NextPrevBtn2 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("next-prev-btn-2", NextPrevBtn2);
