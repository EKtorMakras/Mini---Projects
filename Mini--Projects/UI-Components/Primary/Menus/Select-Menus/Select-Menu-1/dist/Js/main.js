const menuEl = document.querySelector('.menu');
const menuTextEl = document.querySelector('.menu span');
const socialEl = document.querySelector('.social');
const socialItemEls = document.querySelectorAll('.social__item');
console.log(socialItemEls);

menuEl.addEventListener('click', () =>
{
    socialEl.classList.toggle('hide');
    menuEl.classList.toggle('rotate');
})


socialItemEls.forEach(item =>
{
    item.addEventListener('click', () =>
    {
        console.log(item);
        menuTextEl.innerHTML = item.innerHTML;
        socialEl.classList.toggle('hide');
        menuEl.classList.toggle('rotate');
    })
})
