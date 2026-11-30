import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./social-menu-1.html?raw";
import "./social-menu-1.scss";

class SocialMenu1 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("social-menu-1", SocialMenu1);
