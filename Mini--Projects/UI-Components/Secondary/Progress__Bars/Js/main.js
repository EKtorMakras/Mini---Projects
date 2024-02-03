//* ------------------------- Line Bars ------------------------- *//


//$ --------------- lineBar1 --------------- $//

const lineBar1 = document.querySelector('.lineBar1');
const lineBar1Progress = document.querySelector('.lineBar1__progress-done');


lineBar1.addEventListener('mouseover', () => {
    setTimeout(() => {
        lineBar1Progress.style.width = lineBar1Progress.getAttribute('data-done') + '%';
        lineBar1Progress.style.opacity = 1;
    }, 500);
})

//$ --------------- End Of lineBar1 --------------- $//



//$ --------------- Project 1 --------------- $//
//$ --------------- End Of Project 1 --------------- $//



//* ------------------------- Line Bars ------------------------- *//