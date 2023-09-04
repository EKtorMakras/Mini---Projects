import { dom } from './DOM.js';



//  ================ Variables ================ //
let timeout;

const second = 1000;
const minute = 60 * second;
const hour = 60 * minute;
const day = hour * 24;

//  ================ Init ================ //
document.addEventListener('DOMContentLoaded', initApp());


function initApp() { 
  updateCountdown();
}



//  ================ Update ================ //

function updateCountdown() { 
  clearTimeout(timeout);

  // Current
  const currentDate = new Date();
  const currentYear = currentDate.getFullYear();
  const currentTime = currentDate.getTime();

  // New
  const newYear = currentYear + 1;
  const newYearDate = new Date(`Jan 1, ${newYear} 00:00:00`);
  const futureTime = newYearDate.getTime();

  const timeDiff = futureTime - currentTime;
  
  const days = Math.floor(timeDiff / day);
  const hours = Math.floor((timeDiff % day) / hour);
  const minutes = Math.floor((timeDiff % hour) / minute);
  const seconds = Math.floor((timeDiff % minute) / second);

  dom.newYear.textContent = newYear;
  dom.days.textContent = days;
  dom.hours.textContent = hours;
  dom.minutes.textContent = minutes;
  dom.seconds.textContent = seconds;

  timeout = setTimeout(() => {
    updateCountdown();
  }, 1000);
}