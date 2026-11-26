import { getDomElement } from "../../utils.js";
import switchSoundUrl from "@/assets/audio/switch.mp3";

const switchInput = getDomElement("#toggleBtn15__input");
switchInput.addEventListener("change", () => {
  const audio = new Audio(switchSoundUrl);
  audio.play();
});
