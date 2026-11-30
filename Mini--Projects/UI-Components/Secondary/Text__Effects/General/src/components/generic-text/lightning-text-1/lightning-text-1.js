import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./lightning-text-1.html?raw";
import "./lightning-text-1.scss";

class LightningText1 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("lightning-text-1", LightningText1);
