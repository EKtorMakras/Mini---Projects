import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./social-menu-4.html?raw";
import "./social-menu-4.scss";

class SocialMenu4 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("social-menu-4", SocialMenu4);
