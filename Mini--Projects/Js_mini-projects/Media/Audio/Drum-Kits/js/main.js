import { dom } from "./DOM.js";

//  ================ Variables ================ //
const kits = ["crash", "kick", "snare", "tom"];

//  ================ Init ================ //
document.addEventListener("DOMContentLoaded", initApp);

function initApp() {
  createBtns();
}

//  ================ Display ================ //
function createBtns() {
  kits.forEach((kit) => {
    const btn = document.createElement("button");
    dom.btnsWrapper.appendChild(btn);

    btn.dataset.id = kit;
    btn.classList.add("drumkits__btn");
    btn.innerText = kit;
    btn.style.backgroundImage = `url(../images/${kit}.png)`;

    btn.addEventListener("click", (evt) => {
      playSound(kit);
    });
    window.addEventListener("keydown", (evt) => {
      keyPressed(evt, kit);
    });

    const audio = document.createElement("audio");
    audio.src = `assets/sounds/${kit}.mp3`;
    audio.dataset.name = `audio-${kit}`;
    dom.btnsWrapper.appendChild(audio);
  });
}

//  ================ Sound ================ //
function playSound(kit) {
  const selectedAudio = document.querySelector(`[data-name="audio-${kit}"]`);
  selectedAudio.currentTime = 0;
  selectedAudio.play();
  shrinkElement(kit);
}

function keyPressed(evt, kit) {
  if (evt.key === kit.slice(0, 1)) {
    playSound(kit);
  }
}

function shrinkElement(kit) {
  const currentEl = document.querySelector(`[data-id="${kit}"]`);
  currentEl.style.transform = "scale(.9)";
  setTimeout(() => {
    currentEl.style.transform = "scale(1)";
  }, 100);
}
