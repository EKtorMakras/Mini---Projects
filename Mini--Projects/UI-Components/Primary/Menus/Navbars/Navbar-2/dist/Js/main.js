const bars = document.querySelector('.nav-bars');
const navList = document.querySelector('.nav-list');

bars.addEventListener('click', () =>
{
    navList.classList.toggle('show-menu')
})