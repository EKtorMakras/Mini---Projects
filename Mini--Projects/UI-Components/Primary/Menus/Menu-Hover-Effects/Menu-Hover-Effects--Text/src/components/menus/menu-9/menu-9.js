import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./menu-9.html?raw";
import "./menu-9.scss";

class Menu9 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("menu-9", Menu9);
