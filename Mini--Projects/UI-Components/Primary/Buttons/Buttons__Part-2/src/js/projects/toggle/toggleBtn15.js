import { getDomElement } from "../../utils.js";

const switchInput = getDomElement("#toggleBtn15__input");
switchInput.addEventListener("change", () => {
    const audio = new Audio("/src/assets/audio/switch.mp3");
    audio.play();
});
