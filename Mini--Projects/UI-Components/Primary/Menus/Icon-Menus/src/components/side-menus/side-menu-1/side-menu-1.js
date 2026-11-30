import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./side-menu-1.html?raw";
import "./side-menu-1.scss";

class SideMenu1 extends BaseComponent {
  constructor() {
    super(markup);
  }

  // Hovering an item marks it active and tints the tile with its data-color.
  setup() {
    const background = this.closest(".bg");
    const items = this.querySelectorAll(".sideMenu1__item");

    items.forEach((item) => {
      item.addEventListener("mouseover", () => {
        items.forEach((otherItem) => otherItem.classList.remove("active"));
        item.classList.add("active");
        background.style.backgroundColor = item.dataset.color;
      });
    });
  }
}

defineComponent("side-menu-1", SideMenu1);
