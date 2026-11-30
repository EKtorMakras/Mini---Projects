import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./vertical-menu-5.html?raw";
import "./vertical-menu-5.scss";

class VerticalMenu5 extends BaseComponent {
  constructor() {
    super(markup);
  }

  setup() {
    const list = this.querySelector(".verticalMenu5__list");
    const cursor = this.querySelector(".cursor");

    list.addEventListener("mousemove", (event) => {
      const rect = list.getBoundingClientRect();

      cursor.style.left = `${event.clientX - rect.left}px`;
      cursor.style.top = `${event.clientY - rect.top}px`;
    });
  }
}

defineComponent("vertical-menu-5", VerticalMenu5);
