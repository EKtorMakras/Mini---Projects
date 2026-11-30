import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./netflix-form.html?raw";
import "./netflix-form.scss";

const STATES = ["valid", "not-valid"];

// Each input's label (next sibling) shows valid/not-valid; an empty field gets an alert below its group.
function validateInput(event) {
  const input = event.target;
  const label = input.nextElementSibling;
  const group = input.parentElement;
  const hasAlert = group.nextElementSibling?.classList.contains("alert");
  const state = input.value.length === 0 ? "not-valid" : "valid";

  label.classList.remove(...STATES);
  label.classList.add(state);

  if (state === "not-valid" && !hasAlert) {
    const alert = document.createElement("div");
    alert.textContent = "This field is mandatory";
    alert.classList.add("alert");
    group.parentElement.insertBefore(alert, group.nextElementSibling);
  }

  if (state === "valid" && hasAlert) {
    group.nextElementSibling.remove();
  }
}

class NetflixForm extends BaseComponent {
  constructor() {
    super(markup);
  }

  setup() {
    const passwordInput = this.querySelector("#password");
    const togglePassword = this.querySelector(".netflixForm__form-toggle-password");

    this.querySelectorAll(".netflixForm__form-group .netflixForm__form-input").forEach((input) => {
      input.addEventListener("blur", validateInput);
      input.addEventListener("input", validateInput);
    });

    togglePassword.addEventListener("click", () => {
      const isHidden = togglePassword.classList.toggle("show");

      togglePassword.textContent = isHidden ? "Show" : "Hide";
      passwordInput.type = isHidden ? "password" : "text";
    });
  }
}

defineComponent("netflix-form", NetflixForm);
