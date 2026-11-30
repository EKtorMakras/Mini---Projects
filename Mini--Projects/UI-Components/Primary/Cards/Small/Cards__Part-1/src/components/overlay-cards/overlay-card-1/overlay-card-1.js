import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./overlay-card-1.html?raw";
import "./overlay-card-1.scss";

class OverlayCard1 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("overlay-card-1", OverlayCard1);
