import { BaseComponent, defineComponent } from "../../base/base-component.js";
import { uniqueId } from "../../base/unique-id.js";
import markup from "./select-menu-1.html?raw";
import "./select-menu-1.scss";

/**
 * Custom select, based on Menus/Select-Menus/Select-Menu-1.
 * - The tag's child <option value="..."> elements are the choices.
 * - `placeholder`: text before a choice is made.
 * - Fires a `change` event with `event.detail.value`; `value` reads the current choice.
 * - Enter/Space/ArrowDown open it, arrows move, Enter picks, Escape closes.
 */
class SelectMenu1 extends BaseComponent {
  #button;
  #list;
  #items = [];
  #value = null;

  constructor() {
    super(markup);
  }

  get value() {
    return this.#value;
  }

  setup() {
    this.#button = this.querySelector(".selectMenu1__btn");
    this.#list = this.querySelector(".selectMenu1__list");
    this.#list.id = uniqueId("select-list");
    this.#button.setAttribute("aria-controls", this.#list.id);
    this.querySelector(".selectMenu1__value").textContent = this.getAttribute("placeholder") ?? "Select";

    this.#items = [...this.querySelectorAll("[data-label] option")].map((option) => {
      const item = document.createElement("li");
      item.className = "selectMenu1__item";
      item.id = uniqueId("select-option");
      item.setAttribute("role", "option");
      item.setAttribute("aria-selected", "false");
      item.dataset.value = option.value || option.textContent;
      item.textContent = option.textContent;
      item.addEventListener("click", () => this.#choose(item));
      this.#list.append(item);
      return item;
    });

    this.#button.addEventListener("click", () => this.#toggle(this.#list.hidden));
    this.#button.addEventListener("keydown", (event) => {
      if (event.key === "ArrowDown") {
        event.preventDefault();
        this.#toggle(true);
      }
    });
    this.#list.addEventListener("keydown", (event) => this.#onListKeydown(event));
    this.addEventListener("focusout", (event) => {
      if (!this.contains(event.relatedTarget)) this.#toggle(false);
    });
  }

  #toggle(open) {
    this.#list.hidden = !open;
    this.#button.setAttribute("aria-expanded", String(open));

    if (!open) return;

    const selected = this.#items.find((item) => item.dataset.value === this.#value) ?? this.#items[0];
    this.#highlight(selected);
    this.#list.focus();
  }

  #highlight(item) {
    this.#items.forEach((other) => other.classList.toggle("is-active", other === item));
    this.#list.setAttribute("aria-activedescendant", item.id);
  }

  #choose(item) {
    this.#value = item.dataset.value;
    this.#items.forEach((other) => other.setAttribute("aria-selected", String(other === item)));
    this.querySelector(".selectMenu1__value").textContent = item.textContent;
    this.#toggle(false);
    this.#button.focus();
    this.dispatchEvent(new CustomEvent("change", { detail: { value: this.#value }, bubbles: true }));
  }

  #onListKeydown(event) {
    const active = this.#items.findIndex((item) => item.classList.contains("is-active"));
    const last = this.#items.length - 1;

    if (event.key === "Escape") {
      this.#toggle(false);
      this.#button.focus();
    } else if (event.key === "Enter" || event.key === " ") {
      this.#choose(this.#items[active]);
    } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      const next = event.key === "ArrowDown" ? Math.min(active + 1, last) : Math.max(active - 1, 0);
      this.#highlight(this.#items[next]);
    } else {
      return;
    }

    event.preventDefault();
  }
}

defineComponent("select-menu-1", SelectMenu1);
