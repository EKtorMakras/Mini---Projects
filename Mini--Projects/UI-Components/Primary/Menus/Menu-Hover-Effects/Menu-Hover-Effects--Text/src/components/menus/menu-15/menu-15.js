import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./menu-15.html?raw";
import "./menu-15.scss";

class Menu15 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("menu-15", Menu15);
