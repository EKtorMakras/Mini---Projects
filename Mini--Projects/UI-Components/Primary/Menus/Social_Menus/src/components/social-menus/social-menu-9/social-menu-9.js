import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./social-menu-9.html?raw";
import "./social-menu-9.scss";

class SocialMenu9 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("social-menu-9", SocialMenu9);
