//$ --------------- loadingBar1 --------------- $//
const loadingBar1El = document.querySelector('.loadingBar1');
const loadingBar1Counter = document.querySelector('.loadingBar1__loader-counter');
const loadingBar1LineFront = document.querySelector('.loadingBar1__loader-line--front');

let loadingBar1AnimFinished = true;

function loadingBar1()
{
    loadingBar1AnimFinished = false;
    let idx = 21;

    updateNum();

    function updateNum()
    {
        loadingBar1Counter.innerText = `${idx}%`;
        loadingBar1LineFront.style.width = `${idx}%`
        idx++

        if (idx < 101) {
            setTimeout(updateNum, 25);
        }

        if (idx === 100) {
            loadingBar1AnimFinished = true;
        }
    }
    
}


loadingBar1El.addEventListener('mouseover', () =>
{
    if (loadingBar1AnimFinished) {
        loadingBar1();
    }     
})


//$ --------------- End of loadingBar1 --------------- $//



