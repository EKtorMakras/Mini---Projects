const hamburgerBtn = document.querySelector('.toggle-btn');
const mainHeader = document.querySelector('.main-header');
const overlay = document.querySelector('.overlay');


hamburgerBtn.addEventListener('click', () => {
    mainHeader.classList.toggle('open');
    hamburgerBtn.classList.toggle('open')
    overlay.classList.toggle('open')
})

overlay.addEventListener('click', () => {
    mainHeader.classList.remove('open');
    hamburgerBtn.classList.remove('open')
    overlay.classList.remove('open')
})