import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./menu-1.html?raw";
import "./menu-1.scss";

class Menu1 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("menu-1", Menu1);
