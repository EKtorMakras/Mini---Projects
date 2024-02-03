const box = document.querySelector('#block');
const verticalPosition = document.querySelector('#position-y');
const horizontalPosition = document.querySelector('#position-x');
const size = document.querySelector('#size');
const shape = document.querySelector('#shape-select');
const shapeBtn = document.querySelector('#ok-btn');

const rgbaContainer = document.querySelector('.rgba-container');
const rgbaInputs = document.querySelectorAll('.rgba-container input');

const rgbaR = document.querySelector('#rgba-r');
const rgbaG = document.querySelector('#rgba-g');
const rgbaB = document.querySelector('#rgba-b');
const rgbaA = document.querySelector('#rgba-a');


// Vertical & Horizontal Position Changer
verticalPosition.addEventListener('change', () => {
    box.style.top = verticalPosition.value + 'px';
})

horizontalPosition.addEventListener('change', () => {
    box.style.left = horizontalPosition.value + 'px';
})


// Size & Shape Position Changer
size.addEventListener('change', () => {
    box.style.transform = `scale(${size.value})`
})

shapeBtn.addEventListener('click', () => {
    let shapeOption = shape.value

    if (shapeOption === '1') {
        box.style.borderRadius = '0';
        box.style.clipPath = 'none'
    } else if (shapeOption === '2') {
        box.style.borderRadius = '50%';
        box.style.clipPath = 'none'
    } else if (shapeOption === '3') {
        box.style.clipPath = 'polygon(50% 0%, 0% 100%, 100% 100%)'
        box.style.borderRadius = '0';
    }
})


// Color Changer
rgbaInputs.forEach((input) => {
    input.addEventListener('change', () => {
        box.style.backgroundColor = `rgba(${rgbaR.value},${rgbaG.value},${rgbaB.value},${rgbaA.value})`
    })
});