const imgContainer = document.querySelector('.images-container');
const btn = document.querySelector('.btn');
const imgs = document.querySelectorAll('.img');

btn.addEventListener('click', () =>
{
    let imgNum = 4;
    addNewImages(imgNum);
})


function addNewImages(imgNum)
{
    for (let index = 0; index < imgNum; index++) {
        const randNum = Math.floor((Math.random() + imgs.length + 1) * 1000)
        const newImg = document.createElement('img');
        newImg.src = `https://picsum.photos/300/300?random=${randNum}`;

        imgContainer.appendChild(newImg);
    }
    
}