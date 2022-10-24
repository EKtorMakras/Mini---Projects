const hourEl = document.querySelector('.clock__box-number--hours');
const minEl = document.querySelector('.clock__box-number--minutes');
const secEl = document.querySelector('.clock__box-number--seconds');
const ampmEl = document.querySelector('.clock__ampm');




function updateClock()
{
    let hour = new Date().getHours();
    let min = new Date().getMinutes();
    let sec = new Date().getSeconds();
    let ampm = 'AM'

    if (hour > 12) {
        hour -= 12;
        ampm = 'PM'
    }

    hour = hour < 10 ? '0' + hour : hour;
    min = min < 10 ? '0' + min : min;
    sec = sec < 10 ? '0' + sec : sec;

    hourEl.innerHTML = hour;
    minEl.innerHTML = min;
    secEl.innerHTML = sec;
    ampmEl.innerHTML = ampm;

    setTimeout(() =>
    {
        updateClock()
    },1000)
}

updateClock()