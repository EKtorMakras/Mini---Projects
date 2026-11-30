const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const weekdays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

// ****** DOM Elements ****** //

const giveaway = document.querySelector(".giveaway");
const deadline = document.querySelector(".deadline");
const items = document.querySelectorAll(".deadline-format h4");

// ****** Calc Date Values ****** //
const futureDate = new Date(2023, 4, 23, 15, 34, 2);

const year = futureDate.getFullYear();
const hours = futureDate.getHours();
const minutes = futureDate.getMinutes();
const date = futureDate.getDate();

const month = months[futureDate.getMonth()];
const weekDay = weekdays[futureDate.getDay()];

giveaway.textContent = `
  giveaway ends on ${weekDay}, ${date} ${month} ${year} ${hours}:${minutes}
`;

// Future time in ms
const futureTime = futureDate.getTime();

function getRemainingTime() {
  const currentTime = new Date().getTime();

  const difference = futureTime - currentTime;

  // values in ms
  const oneDay = 24 * 60 * 60 * 1000;
  const oneHour = 60 * 60 * 1000;
  const oneMin = 60 * 1000;

  // calculate all values
  const days = Math.floor(difference / oneDay);
  const hours = Math.floor((difference % oneDay) / oneHour);
  const minutes = Math.floor((difference % oneHour) / oneMin);
  const seconds = Math.floor((difference % oneMin) / 1000);

  // Set values arr
  const values = [days, hours, minutes, seconds];

  items.forEach((item, idx) => {
    item.innerHTML = format(values[idx]);
  });

  if (difference < 0) {
    clearInterval(countdown);
    deadline.innerHTML = `<h4 class="expired">Sorry, this giveaway has expired</h4>`;
  }
}

// Countdown
const countdown = setInterval(getRemainingTime, 1000);

getRemainingTime();

function format(item) {
  if (item < 10) {
    return (item = `0${item}`);
  }

  return item;
}
