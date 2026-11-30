import { BaseComponent, defineComponent } from "../../base/base-component.js";
import { uniqueId } from "../../base/unique-id.js";
import markup from "./modal-1.html?raw";
import "./modal-1.scss";

/**
 * Modal window, based on Pop-ups/Modals/Modal-2, on the native <dialog>.
 * - `button-label`: text of the button that opens it.
 * - `heading`: the dialog title. The tag's children are its body.
 * - Escape (native), the close button and a click on the backdrop close it.
 */
class Modal1 extends BaseComponent {
  constructor() {
    super(markup);
  }

  setup() {
    const openButton = this.querySelector(".modal1__open");
    const dialog = this.querySelector(".modal1__dialog");
    const heading = this.querySelector(".modal1__heading");

    openButton.textContent = this.getAttribute("button-label") ?? "Show modal";
    heading.textContent = this.getAttribute("heading") ?? "";
    heading.id = uniqueId("modal-heading");
    dialog.setAttribute("aria-labelledby", heading.id);

    openButton.addEventListener("click", () => dialog.showModal());
    this.querySelector(".modal1__close").addEventListener("click", () => dialog.close());

    // A click on the dialog element itself (not its content) is a click on the backdrop.
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
  }
}

defineComponent("modal-1", Modal1);
