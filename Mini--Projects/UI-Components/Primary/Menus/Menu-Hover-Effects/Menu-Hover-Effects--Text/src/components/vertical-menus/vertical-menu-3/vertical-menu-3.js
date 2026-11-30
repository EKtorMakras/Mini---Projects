import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./vertical-menu-3.html?raw";
import "./vertical-menu-3.scss";

class VerticalMenu3 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("vertical-menu-3", VerticalMenu3);
