import { BaseComponent, defineComponent } from "../../base/base-component.js";
import { uniqueId } from "../../base/unique-id.js";
import markup from "./tabs-1.html?raw";
import "./tabs-1.scss";

/**
 * Tabs, based on Tabs/Tabs-1.
 * - Each child `<section data-tab="Label">...</section>` becomes one tab.
 * - `active="2"`: the tab shown first (1-based, default 1).
 * - Arrow keys, Home and End move between tabs.
 */
class Tabs1 extends BaseComponent {
  #buttons = [];
  #panels = [];

  constructor() {
    super(markup);
  }

  setup() {
    const buttonList = this.querySelector(".tabs1__btns");
    this.#panels = [...this.querySelectorAll(".tabs1__content > [data-tab]")];

    this.#buttons = this.#panels.map((panel) => {
      const button = document.createElement("button");
      const panelId = uniqueId("tab-panel");

      button.type = "button";
      button.className = "tabs1__btn";
      button.id = uniqueId("tab");
      button.setAttribute("role", "tab");
      button.setAttribute("aria-controls", panelId);
      button.textContent = panel.dataset.tab;

      panel.id = panelId;
      panel.classList.add("tabs1__step");
      panel.setAttribute("role", "tabpanel");
      panel.setAttribute("aria-labelledby", button.id);

      buttonList.append(button);
      return button;
    });

    this.#buttons.forEach((button, index) => {
      button.addEventListener("click", () => this.#select(index));
    });
    buttonList.addEventListener("keydown", (event) => this.#onKeydown(event));

    const firstActive = Number(this.getAttribute("active") ?? 1) - 1;
    this.#select(Math.min(Math.max(firstActive, 0), this.#buttons.length - 1));
  }

  #select(index) {
    this.#buttons.forEach((button, buttonIndex) => {
      const isActive = buttonIndex === index;
      button.setAttribute("aria-selected", String(isActive));
      button.tabIndex = isActive ? 0 : -1;
      this.#panels[buttonIndex].hidden = !isActive;
    });
  }

  #onKeydown(event) {
    const current = this.#buttons.indexOf(document.activeElement);
    const last = this.#buttons.length - 1;
    const next = {
      ArrowRight: current === last ? 0 : current + 1,
      ArrowLeft: current === 0 ? last : current - 1,
      Home: 0,
      End: last,
    }[event.key];

    if (current < 0 || next === undefined) return;

    event.preventDefault();
    this.#select(next);
    this.#buttons[next].focus();
  }
}

defineComponent("tabs-1", Tabs1);
