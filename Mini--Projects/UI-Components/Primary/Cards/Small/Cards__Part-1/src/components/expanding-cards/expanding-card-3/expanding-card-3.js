import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./expanding-card-3.html?raw";
import "./expanding-card-3.scss";

class ExpandingCard3 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("expanding-card-3", ExpandingCard3);
