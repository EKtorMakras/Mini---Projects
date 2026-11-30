import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./eff-3d-card-1.html?raw";
import "./eff-3d-card-1.scss";

class Eff3dCard1 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("eff-3d-card-1", Eff3dCard1);
