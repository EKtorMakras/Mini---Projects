import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./profile-card-1.html?raw";
import "./profile-card-1.scss";

class ProfileCard1 extends BaseComponent {
  constructor() {
    super(markup);
  }
}

defineComponent("profile-card-1", ProfileCard1);
