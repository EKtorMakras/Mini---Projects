import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./vertical-menu-2.html?raw";
import "./vertical-menu-2.scss";

class VerticalMenu2 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("vertical-menu-2", VerticalMenu2);
