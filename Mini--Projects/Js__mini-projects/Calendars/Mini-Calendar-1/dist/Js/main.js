const month = document.querySelector('.calendar__month');
const day = document.querySelector('.calendar__day');
const number = document.querySelector('.calendar__number');
const year = document.querySelector('.calendar__year');


const date = new Date();

const currentMonth = date.getMonth();
console.log(currentMonth);

month.innerHTML = date.toLocaleString('en', {
    month: 'long'
})
day.innerHTML = date.toLocaleString('en', {
    weekday: 'long'
})
number.innerHTML = date.getDate();
year.innerHTML = date.getFullYear();