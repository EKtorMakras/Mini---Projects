import { getDomElement } from "../../utils.js";

const switchInput = getDomElement("#toggleBtn8__switch");

switchInput.addEventListener("click", () => {
    const audio = new Audio("../../../assets/audio/switch.mp3");
    audio.play();
});
