import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./layered-card-1.html?raw";
import "./layered-card-1.scss";

class LayeredCard1 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("layered-card-1", LayeredCard1);
