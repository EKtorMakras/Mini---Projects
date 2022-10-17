//$ ============ Constants ============ //

const list = document.querySelector('.list');
const imgs = Array.from(list.children);

const nextBtn = document.querySelector('.btn-right');
const prevBtn = document.querySelector('.btn-left');


// Getting imgs width
const imgWidth = imgs[0].getBoundingClientRect().width


//$ ============ Functions ============ //

// Arranging imgs next to each other
function setImgsPosition(img, index) {
    img.style.left = imgWidth * index + 'px';
}

imgs.forEach(setImgsPosition)

// moveImg
function moveToImg(list, currentImg, targetImg) {
    list.style.transform = "translateX(-" + targetImg.style.left + ")";
    currentImg.classList.remove('current-img');
    targetImg.classList.add('current-img');
}

// Hide/Show Arrow
function hideShowArrow(imgs, prevBtn, nextBtn, targetIndex) {
    if (targetIndex === 0) {
        prevBtn.classList.add('hidden');
        nextBtn.classList.remove('hidden');
    } else if (targetIndex === imgs.length - 1) {
        prevBtn.classList.remove('hidden');
        nextBtn.classList.add('hidden');
    } else {
        prevBtn.classList.remove('hidden');
        nextBtn.classList.remove('hidden');
    }
}

//$ ============ Buttons ============ //

// When we click the right button, move images to the left
nextBtn.addEventListener('click', () => {

    const currentImg = list.querySelector('.current-img');
    const nextImg = currentImg.nextElementSibling;
    const nextIndex = imgs.findIndex((img) => {
        return img === nextImg
    })


    moveToImg(list, currentImg, nextImg);
    hideShowArrow(imgs, prevBtn, nextBtn, nextIndex);
})



// When we click the left button, move images to the right
prevBtn.addEventListener('click', () => {

    const currentImg = list.querySelector('.current-img');
    const prevImg = currentImg.previousElementSibling;
    const prevIndex = imgs.findIndex((img) => {
        return img === prevImg
    })


    moveToImg(list, currentImg, prevImg);
    hideShowArrow(imgs, prevBtn, nextBtn, prevIndex);
})