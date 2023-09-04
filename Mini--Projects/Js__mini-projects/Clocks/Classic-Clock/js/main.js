import { dom } from './DOM.js';


//  ================ Variables ================ //
let updateClockInterval;


//  ================ Init ================ //
document.addEventListener('DOMContentLoaded', initApp());


function initApp() { 
  loadEventListeners();
  updateClock();
}


//  ================ Listeners ================ //
function loadEventListeners() { 
}


//  ================ Update ================ //
function updateClock() {
  clearInterval(updateClockInterval);
  const currentDate = new Date();

  const hour = currentDate.getHours();
  const minute = currentDate.getMinutes();
  const second = currentDate.getSeconds();

  const hourDeg = ( hour / 12 ) * 360;
  dom.hour.style.transform = `rotate(${hourDeg}deg)`;

  const minDeg = ( minute / 60 ) * 360;
  dom.minute.style.transform = `rotate(${minDeg}deg)`;

  const secondDeg = ( second / 60 ) * 360;
  dom.second.style.transform = `rotate(${secondDeg}deg)`;

  updateClockInterval = setInterval(() => {
    updateClock();
  }, 1000);
}
