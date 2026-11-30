import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./vertical-menu-1.html?raw";
import "./vertical-menu-1.scss";

class VerticalMenu1 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("vertical-menu-1", VerticalMenu1);
