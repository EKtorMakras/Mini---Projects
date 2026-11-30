import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./typewriter-1.html?raw";
import "./typewriter-1.scss";

const DEFAULT_WORDS = "A YouTuber, A Web Developer, A Freelancer, An Instructor";
const TYPE_INTERVAL = 200;
const WORD_PAUSE = 1500;

class Typewriter1 extends BaseComponent {
  constructor() {
    super(markup);
  }

  // words="A, B, C": the phrases typed after "I am", one after another.
  setup() {
    const text = this.querySelector(".typewriter1__text");
    const words = (this.getAttribute("words") ?? DEFAULT_WORDS).split(",").map((word) => word.trim());

    let wordIndex = 0;
    let characterIndex = 0;

    const typeNextCharacter = () => {
      const word = words[wordIndex];
      text.textContent = `I am ${word.slice(0, characterIndex)}`;
      characterIndex++;

      if (characterIndex <= word.length) {
        setTimeout(typeNextCharacter, TYPE_INTERVAL);
        return;
      }

      wordIndex = (wordIndex + 1) % words.length;
      characterIndex = 0;
      setTimeout(typeNextCharacter, WORD_PAUSE + TYPE_INTERVAL);
    };

    typeNextCharacter();
  }
}

defineComponent("typewriter-1", Typewriter1);
