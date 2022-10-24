const nextBtn = document.querySelector('.icon--next');
const prevBtn = document.querySelector('.icon--prev');
const imgContainer = document.querySelector('.img-wrapper');
const imgsEl = document.querySelectorAll('.img');

let currentImg = 1;

let timeout;

nextBtn.addEventListener('click', () =>
{
    currentImg++;
    clearTimeout(timeout);
    updateImg();
})

prevBtn.addEventListener('click', () =>
{
    currentImg--;
    clearTimeout(timeout);
    updateImg();
})

updateImg();

function updateImg()
{
    if (currentImg > imgsEl.length) {
        imgContainer.style.transition = 'none';
        currentImg = 1;
    } else if (currentImg < 1) {
        imgContainer.style.transition = 'none';
        currentImg = imgsEl.length
    } else {
    imgContainer.style.transition = 'transform .5s ease-in-out';
    }
    
    imgContainer.style.transform = `translateX(-${(currentImg - 1) * 600}px)`
    
    timeout = setTimeout(() =>
    {
        currentImg++;
        updateImg();
    },3000)
}
