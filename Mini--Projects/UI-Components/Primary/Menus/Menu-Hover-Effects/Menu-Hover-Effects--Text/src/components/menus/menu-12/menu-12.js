import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./menu-12.html?raw";
import "./menu-12.scss";

class Menu12 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("menu-12", Menu12);
