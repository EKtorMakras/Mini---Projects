import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./overlay-card-2.html?raw";
import "./overlay-card-2.scss";

class OverlayCard2 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("overlay-card-2", OverlayCard2);
