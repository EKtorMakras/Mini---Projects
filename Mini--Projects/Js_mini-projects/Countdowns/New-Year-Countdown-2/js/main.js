import { dom } from './DOM.js';
import { randomNumberBetween } from './utils.js';


//  ================ Variables ================ //
let fireworkInterval;
let song = new Audio('../assets/happy-new-year.mp3');
song.muted = true;

//  ================ Init ================ //
document.addEventListener('DOMContentLoaded', initApp);

function initApp() { 
  loadEventListeners();
  showSpinner();
  setInterval(updateCountdown, 1000);
}

//  ================ Events ================ //
function loadEventListeners() {
  document.addEventListener('click', () => {
      const currentTime = new Date();
      if (currentTime.getMonth() === 0 && currentTime.getDate() === 1 && song.paused) {
          song.play();
      }
  });
}

//  ================ Calculate ================ //
function updateCountdown() {
  const currentTime = new Date();
  const currentYear = new Date().getFullYear();
  const newYearTime = new Date(`January 01 ${currentYear + 1} 00:00:00`);
  const diff = newYearTime - currentTime;
  
  const days = Math.floor(diff / 1000 / 60 / 60 / 24);
  const hours = Math.floor(diff / 1000 / 60 / 60) % 24;
  const minutes = Math.floor(diff / 1000 / 60) % 60;
  const seconds = Math.floor(diff / 1000) % 60;
  
  dom.days.textContent = formatTime(days);
  dom.hours.textContent = formatTime(hours);
  dom.minutes.textContent = formatTime(minutes);
  dom.seconds.textContent = formatTime(seconds);
  dom.year.textContent = currentYear;

  // Check if it's January 1st
  if (currentTime.getMonth() === 0 && currentTime.getDate() === 1) {
      dom.year.classList.add('newYearCelebration');

    // Clear the previous interval if it exists
    if (!fireworkInterval) {
      // Create a firework every 2 seconds for the whole day
      fireworkInterval = setInterval(createFirework, 2000);
    }

    // start playing the song if it's not already playing
    if (song.paused) {
      song.muted = false;
      song.play();
    }
  } else {
      dom.year.classList.remove('newYearCelebration');
      clearInterval(fireworkInterval);
  }
}

function showSpinner() {
  setTimeout(() => {
    dom.loading.remove();
    dom.countdown.style.display = 'flex';
  }, 1000);
}

function createFirework() {
    // create firework div
    const firework = document.createElement('div');
    firework.classList.add('firework');

    // set random width between 30 and 150px
    const dimension = randomNumberBetween(30, 150);
    firework.style.width = `${dimension}px`;
    firework.style.height = `${dimension}px`;

    // position firework randomly within the visible area of the page
    firework.style.left = Math.random() * (window.innerWidth - dimension) + 'px';
    firework.style.top = Math.random() * (window.innerHeight - dimension) + 'px';

    // append firework to body
    document.body.appendChild(firework);

    // remove firework after animation ends
    setTimeout(() => {
        firework.remove();
    }, 2000);
}

function formatTime (time) {
  const formattedTime = time < 10 ? '0' + time : time;
  return formattedTime;
}