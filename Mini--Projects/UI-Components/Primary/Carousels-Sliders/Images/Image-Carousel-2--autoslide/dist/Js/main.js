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
        currentImg = 1;
    } else if (currentImg < 1) {
        currentImg = imgsEl.length
    }
    imgContainer.style.transform = `translateX(-${(currentImg - 1) * 600}px)`
    
    timeout = setTimeout(() =>
    {
        currentImg++;
        updateImg();
    },3000)
}
