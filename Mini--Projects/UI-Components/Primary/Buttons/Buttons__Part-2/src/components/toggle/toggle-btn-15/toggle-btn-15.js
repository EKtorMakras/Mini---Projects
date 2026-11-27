import { BaseComponent, defineComponent } from "../../base/base-component.js";
import switchSoundUrl from "@/assets/audio/switch.mp3";
import markup from "./toggle-btn-15.html?raw";
import "./toggle-btn-15.scss";

class ToggleBtn15 extends BaseComponent {
  constructor() {
    super(markup);
  }

  setup() {
    const switchInput = this.querySelector(".toggleBtn15__input");

    switchInput.addEventListener("change", () => {
      const audio = new Audio(switchSoundUrl);
      audio.play();
    });
  }
}

defineComponent("toggle-btn-15", ToggleBtn15);
