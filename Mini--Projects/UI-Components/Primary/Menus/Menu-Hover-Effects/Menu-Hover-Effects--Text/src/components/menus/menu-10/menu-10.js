import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./menu-10.html?raw";
import "./menu-10.scss";

class Menu10 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("menu-10", Menu10);
