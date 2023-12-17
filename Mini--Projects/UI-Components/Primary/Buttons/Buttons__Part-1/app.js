//$ --------------- fillOnHoverBtn11 --------------- $//

const fillOnHoverBtn11 = document.querySelector('.fillOnHoverBtn11__btn');

fillOnHoverBtn11.addEventListener('mouseover', (e) =>
{
    const x = e.pageX - fillOnHoverBtn11.offsetLeft;
    const y = e.pageY - fillOnHoverBtn11.offsetTop;

    fillOnHoverBtn11.style.setProperty('--xPos',x + 'px')
    fillOnHoverBtn11.style.setProperty('--yPos',y + 'px')
})

//$ --------------- End of fillOnHoverBtn11 --------------- $//