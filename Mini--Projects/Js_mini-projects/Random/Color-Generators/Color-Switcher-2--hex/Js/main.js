const hexCode = document.querySelector('.switcher__hexCode');
const btn = document.querySelector('.switcher__btn');



function generateColor()
{
    const color = `#${Math.random().toString(16).substring(2,8)}`

    hexCode.textContent = color;
    document.body.style.backgroundColor = `${color}`
    
}


btn.addEventListener('click', () =>
{
    generateColor();
})