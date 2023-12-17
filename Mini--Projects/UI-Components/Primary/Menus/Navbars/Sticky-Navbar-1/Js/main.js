const nav = document.querySelector('.nav');
const main = document.querySelector('.main');


window.addEventListener('scroll', () =>
{
    if (window.scrollY >= main.offsetTop - nav.offsetHeight) {
        nav.classList.add('active');
    } else {
        nav.classList.remove('active')
    }
})