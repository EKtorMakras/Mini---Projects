import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./social-menu-7.html?raw";
import "./social-menu-7.scss";

class SocialMenu7 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("social-menu-7", SocialMenu7);
