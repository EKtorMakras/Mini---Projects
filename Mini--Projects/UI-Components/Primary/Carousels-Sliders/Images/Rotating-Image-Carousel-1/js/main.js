const carouselEl = document.querySelector('.carousel');

const prevBtn = document.querySelector('.carousel__btn--prev');
const nextBtn = document.querySelector('.carousel__btn--next');

let deg = 0;
let timeout;
let direction = 'forwards'


prevBtn.addEventListener('click', () =>
{
    clearTimeout(timeout);
    direction = 'backwards'
    deg += 45;
    updateGallery(direction);
})

nextBtn.addEventListener('click', () =>
{
    clearTimeout(timeout);
    direction = 'forwards'
    deg -= 45;
    updateGallery(direction);
})


function updateGallery(direction)
{
    carouselEl.style.transform = `perspective(1000px) rotateY(${deg}deg)`

    if (direction === 'forwards') {
        timeout = setTimeout(() => {
            deg -= 45;
            updateGallery(direction);
        }, 2200); 
    } else if(direction === 'backwards') {
        timeout = setTimeout(() => {
            deg += 45;
            updateGallery(direction);
        }, 2200);
    }
}

updateGallery(direction);