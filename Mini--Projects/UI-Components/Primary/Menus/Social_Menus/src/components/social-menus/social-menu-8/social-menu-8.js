import VanillaTilt from "../../../vendor/vanillaTilt.js";
import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./social-menu-8.html?raw";
import "./social-menu-8.scss";

const socialColors = {
  facebook: "#1877f2",
  twitter: " #1da1f2",
  youtube: "#c4302b",
  linkedin: "#0e76a8",
  instagram: "#e95950",
};

const defaultBackground = "#f7fffe";

class SocialMenu8 extends BaseComponent {
  constructor() {
    super(markup);
  }

  setup() {
    // The demo tints its own tile, the .bg box around this element.
    const background = this.closest(".bg");
    const items = this.querySelectorAll("li");
    const links = this.querySelectorAll("a");

    items.forEach((item) => {
      item.addEventListener("mouseenter", () => {
        background.style.backgroundColor = socialColors[item.dataset.text];
      });

      item.addEventListener("mouseleave", () => {
        background.style.backgroundColor = defaultBackground;
      });
    });

    links.forEach((link) => {
      VanillaTilt.init(link, {
        max: 30,
        speed: 400,
        glare: true,
        "max-glare": 1,
      });
    });
  }
}

defineComponent("social-menu-8", SocialMenu8);
