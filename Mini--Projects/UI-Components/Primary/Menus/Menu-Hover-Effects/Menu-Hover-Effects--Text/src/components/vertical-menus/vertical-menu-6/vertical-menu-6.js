import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./vertical-menu-6.html?raw";
import "./vertical-menu-6.scss";

class VerticalMenu6 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("vertical-menu-6", VerticalMenu6);
