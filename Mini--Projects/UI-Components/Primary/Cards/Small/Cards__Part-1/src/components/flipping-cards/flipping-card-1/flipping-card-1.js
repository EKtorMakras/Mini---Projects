import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./flipping-card-1.html?raw";
import "./flipping-card-1.scss";

class FlippingCard1 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("flipping-card-1", FlippingCard1);
