// DOM Elements
const currentMonthEl = document.querySelector('.calendar__current-month');
const currentDateEl = document.querySelector('.calendar__current-date');
const datesEl = document.querySelector('.calendar__dates');
const weekday = document.querySelector('.calendar__weekday');



// Current Date
const currentMonth = new Date().getMonth();
const currentYear = new Date().getFullYear();
const currentDate = new Date().getDate();
// const currentMonth = new Date().getMonth();
// const currentMonth = new Date().getMonth();
const fullMonths = ["January", "February", "March", "April", "May", "June", "July",
    "August", "September", "October", "November", "December"
];
const lastDay = new Date(currentYear, currentMonth + 1, 0).getDate();
const firstDay = new Date(currentYear, currentMonth, 1).getDay() - 1;
const prevMonthLastDay = new Date(currentYear, currentMonth, 0).getDate();


// Update Header Text
currentMonthEl.textContent = fullMonths[currentMonth];
currentDateEl.textContent = new Date().toDateString()


// Creating next Days
let days = '';
let prevMonthDay = prevMonthLastDay - firstDay + 1;


for (let i = 0; i < firstDay; i++) {
    days += `<div class="calendar__date previous">${prevMonthDay}</div>`
    prevMonthDay++;
}

for (let i = 1; i <= lastDay; i++) {
    if (i === currentDate) {
        days += `<div class="calendar__date today">${i}</div>`
    } else {
        days += `<div class="calendar__date">${i}</div>`
    }

}
datesEl.innerHTML = days;


// Setting the Width of next dates
const dates = document.querySelectorAll('.calendar__date');


// Set Date Widths
function updateWidth() {
    const width = weekday.offsetWidth - 0.5 + 'px';

    dates.forEach(date => {
        date.style.width = width;
    })
}

updateWidth();
window.addEventListener('resize', updateWidth)