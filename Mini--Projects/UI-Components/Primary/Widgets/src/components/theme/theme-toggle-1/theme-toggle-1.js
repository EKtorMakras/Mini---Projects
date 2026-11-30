import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./theme-toggle-1.html?raw";
import "./theme-toggle-1.scss";

const DEFAULT_STORAGE_KEY = "theme-toggle-1";

function readStoredTheme(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function storeTheme(key, theme) {
  try {
    localStorage.setItem(key, theme);
  } catch {
    // Storage can be blocked (private mode); the toggle still works for this visit.
  }
}

/**
 * Dark mode switch, based on Dark_Mode/Dark-mode-2--local-storage.
 * - Sets data-theme="dark|light" on `target` (a selector; default: its demo tile).
 * - Remembers the choice in localStorage under `storage-key`.
 * - The tag's children are the label next to the switch.
 */
class ThemeToggle1 extends BaseComponent {
  constructor() {
    super(markup);
  }

  setup() {
    const switchButton = this.querySelector(".themeToggle1__switch");
    const targetSelector = this.getAttribute("target");
    const target = targetSelector ? document.querySelector(targetSelector) : this.closest(".project");
    const storageKey = this.getAttribute("storage-key") ?? DEFAULT_STORAGE_KEY;

    const apply = (theme) => {
      const isDark = theme === "dark";
      target.dataset.theme = theme;
      switchButton.setAttribute("aria-checked", String(isDark));
    };

    apply(readStoredTheme(storageKey) ?? "light");

    switchButton.addEventListener("click", () => {
      const theme = switchButton.getAttribute("aria-checked") === "true" ? "light" : "dark";
      apply(theme);
      storeTheme(storageKey, theme);
    });
  }
}

defineComponent("theme-toggle-1", ThemeToggle1);
