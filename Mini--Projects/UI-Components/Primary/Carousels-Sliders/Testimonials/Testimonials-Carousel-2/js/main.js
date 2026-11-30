const slides = document.querySelectorAll('.slide');
const indicatorImgs = document.querySelectorAll('.indicator-img');


for (let i = 0; i < indicatorImgs.length; i++) {

    indicatorImgs[i].addEventListener('click', () => {

        for (let j = 0; j < indicatorImgs.length; j++) {
            indicatorImgs[j].classList.remove('active');
        }
        indicatorImgs[i].classList.add('active');


        for (let k = 0; k < slides.length; k++) {
            slides[k].classList.remove('active');
        }
        slides[i].classList.add('active');
    })
}