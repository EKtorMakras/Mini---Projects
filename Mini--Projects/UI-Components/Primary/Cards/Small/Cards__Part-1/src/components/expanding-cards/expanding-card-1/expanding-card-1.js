import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./expanding-card-1.html?raw";
import "./expanding-card-1.scss";

class ExpandingCard1 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("expanding-card-1", ExpandingCard1);
