import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./menu-3.html?raw";
import "./menu-3.scss";

class Menu3 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("menu-3", Menu3);
