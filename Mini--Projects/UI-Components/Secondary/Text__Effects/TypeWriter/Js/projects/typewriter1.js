import { getDomElement } from "../utils.js"


const textEl = getDomElement('.typewriter1__text');
const careers = [ 'A YouTuber', 'A Web Developer', 'A Freelancer', 'An Instructor' ];

let careersIndex = 0;
let characterIndex = 0;
let timeout;


async function updateText() {
  clearTimeout(timeout);

  textEl.textContent = `I am ${careers[ careersIndex ].slice(0, characterIndex)}`;
  characterIndex++;

  if (characterIndex === careers[ careersIndex ].length + 1) {

    await new Promise((resolve) => {
      setTimeout(() => {
        resolve();
      }, 1500);
    });

    careersIndex++;
    characterIndex = 0;
  }

  if (careersIndex === careers.length) { 
    careersIndex = 0;
  }

  timeout = setTimeout(() => {
    updateText();
  }, 200);
}

updateText();