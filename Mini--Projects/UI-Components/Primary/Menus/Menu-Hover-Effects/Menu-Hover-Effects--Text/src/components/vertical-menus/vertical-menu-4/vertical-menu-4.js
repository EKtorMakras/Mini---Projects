import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./vertical-menu-4.html?raw";
import "./vertical-menu-4.scss";

class VerticalMenu4 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("vertical-menu-4", VerticalMenu4);
