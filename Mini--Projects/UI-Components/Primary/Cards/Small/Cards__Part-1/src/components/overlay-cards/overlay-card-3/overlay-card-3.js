import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./overlay-card-3.html?raw";
import "./overlay-card-3.scss";

class OverlayCard3 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("overlay-card-3", OverlayCard3);
