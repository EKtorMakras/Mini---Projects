import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./menu-14.html?raw";
import "./menu-14.scss";

class Menu14 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("menu-14", Menu14);
