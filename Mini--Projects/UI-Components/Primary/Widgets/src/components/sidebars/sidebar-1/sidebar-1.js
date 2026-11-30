import { BaseComponent, defineComponent } from "../../base/base-component.js";
import { uniqueId } from "../../base/unique-id.js";
import markup from "./sidebar-1.html?raw";
import "./sidebar-1.scss";

/**
 * Overlay sidebar, based on Menus/Sidebars/Sidebar2--overlay.
 * - The tag's children (a list of links) are the panel content.
 * - The hamburger, a click on the overlay and Escape close it.
 * - It slides in over its own frame, so it can sit inside a demo tile.
 */
class Sidebar1 extends BaseComponent {
  constructor() {
    super(markup);
  }

  setup() {
    const frame = this.querySelector(".sidebar1__frame");
    const toggle = this.querySelector(".sidebar1__toggle");
    const panel = this.querySelector(".sidebar1__panel");
    const overlay = this.querySelector(".sidebar1__overlay");

    panel.id = uniqueId("sidebar");
    toggle.setAttribute("aria-controls", panel.id);

    const setOpen = (isOpen) => {
      frame.classList.toggle("is-open", isOpen);
      toggle.setAttribute("aria-expanded", String(isOpen));
      panel.inert = !isOpen;
    };

    setOpen(false);
    toggle.addEventListener("click", () => setOpen(!frame.classList.contains("is-open")));
    overlay.addEventListener("click", () => setOpen(false));
    frame.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;

      setOpen(false);
      toggle.focus();
    });
  }
}

defineComponent("sidebar-1", Sidebar1);
