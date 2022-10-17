const fullImg = document.createElement('img')
const smallImg = document.querySelectorAll('.gallery img');
const modal = document.querySelector('.modal');


fullImg.classList.add('full-img')


smallImg.forEach(img => {

    img.addEventListener('click', () => {

        // Changing Images Dynamically
        const imgNumber = img.getAttribute('alt')
        fullImg.src = `img/full/${imgNumber}.jpg`
        modal.appendChild(fullImg)


        modal.classList.add('open')
        fullImg.classList.add('open')
    });
});


modal.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
        modal.classList.remove('open')
        fullImg.classList.remove('open')
    }
})