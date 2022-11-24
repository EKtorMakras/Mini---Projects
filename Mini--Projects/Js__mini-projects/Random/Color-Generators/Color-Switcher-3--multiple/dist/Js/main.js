const container = document.querySelector('.switchers-container');


for (let i = 0; i < 20; i++) {

    const randColor = randomColor();
    const textColor = getContrastYIQ(randColor)

    const box  = document.createElement('div');
    box.classList.add('switcher');
    box.innerHTML = `<span class="switcher__colorCode" style='color:${textColor}'>${randColor}</span>`
    box.style.backgroundColor = randColor;
    container.appendChild(box);
    
}



function randomColor()
{
    const chars = '0123456789abcdef'
    charsArr = [...chars]

    const colorCodeLength = 6;

    let color =  ''

    for (let i = 0; i < colorCodeLength; i++) {
        const randIndx = Math.floor(Math.random() * charsArr.length)
        const randChar = charsArr[randIndx]
        color += randChar;
    }
    
    return `#${color}`
}



function getContrastYIQ(hexcolor){
    hexcolor = hexcolor.replace("#", "");
    var r = parseInt(hexcolor.substr(0,2),16);
    var g = parseInt(hexcolor.substr(2,2),16);
    var b = parseInt(hexcolor.substr(4,2),16);
    var yiq = ((r*299)+(g*587)+(b*114))/1000;
    return (yiq >= 128) ? '#333' : '#eee';
}