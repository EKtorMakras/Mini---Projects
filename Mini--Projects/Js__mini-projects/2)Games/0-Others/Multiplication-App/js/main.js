import { dom } from './DOM.js';
import { randomNumberBetween } from './utils.js';
import { getDomElement } from "./utils.js";



//  ================ Variables ================ //
const difficultyThresholds = {
  easy: 20,
  normal: 50,
  hard: 100
}
const totalTime = 120;
let timeLeft = totalTime;
let timerInterval;
let upperLimit = difficultyThresholds.easy;
let rightAnswer;
let score = 0;



//  ================ Init ================ //
document.addEventListener('DOMContentLoaded', initApp());


function initApp() { 
  loadEventListeners();
  setInitialNumbers();
  updateScore();
  timerInterval = setInterval(updateTimer, 1000);
}



//  ================ Listeners ================ //
function loadEventListeners() { 
  dom.difficulty.addEventListener('input', updateDifficulty);
  dom.form.addEventListener('submit', checkAnswer);
}



//  ================ Calculate ================ //
function setInitialNumbers() { 
  const num1 = randomNumberBetween(2, upperLimit);
  const num2 = randomNumberBetween(2, upperLimit);

  dom.firstNum.textContent = num1;
  dom.secondNum.textContent = num2;

  rightAnswer = num1 * num2;
}


function updateDifficulty(evt) {
  const value = evt.target.value;
  upperLimit = difficultyThresholds[value];

  timeLeft = totalTime;
  score = 0;
  updateScore();
  setInitialNumbers();
 }


function updateTimer() {
  if (timeLeft > 0) {
    timeLeft--;
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    dom.timer.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
  } else {
    // Game over if time runs out
    clearInterval(timerInterval);
    showGameOver("Time's up! You lost.");
  }
}


function checkAnswer(evt) {
  evt.preventDefault();

  const enteredValue = Number(dom.answer.value);

  if (enteredValue === rightAnswer) {
    score++;
  }
  else {
    score--;
  }

  checkIfWon();
  updateScore();
  setInitialNumbers();
  clearInput();
}

//  ================ Display ================ //
function updateScore() {
  dom.score.textContent = score;
}

function clearInput() {
  dom.answer.value = '';
}

function checkIfWon() {
  if (score === 10) {
    dom.calculator.innerHTML = `
      <h1 class="gameOver__text">You Won!!</h1>
      <button class="btn gameOver__btn">Play Again</button>
    `
    const playAgainBtn = getDomElement('.gameOver__btn');
    playAgainBtn.addEventListener('click', () => {
      window.location.reload()
    })
  }
}

function showGameOver(message) {
  clearInterval(timerInterval);
  dom.calculator.innerHTML = `
    <h1 class="gameOver__text">${message}</h1>
    <button class="btn gameOver__btn">Play Again</button>
  `;

  const playAgainBtn = getDomElement('.gameOver__btn');

  playAgainBtn.addEventListener('click', () => {
    window.location.reload();
  });
}