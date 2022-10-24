const countEl = document.querySelector('.counter__count');
const btnsEl = document.querySelectorAll('.btn');


let total = 0;


btnsEl.forEach(btn => {
    btn.addEventListener('click', (evt) =>
    {
        const targetBtn = evt.currentTarget.classList;

        if (targetBtn.contains('btn-danger')) {
            total--;
        }

        if (targetBtn.contains('btn-success')) {
            total++;
        }

        if (targetBtn.contains('btn-secondary')) {
            total = 0;
        }

        updateTotal();
    })
});


function updateTotal()
{
    countEl.textContent = total;

    if (total < 0) {
        countEl.classList.remove('positive');
        countEl.classList.add('negative');
    } else if (total > 0) {
        countEl.classList.remove('negative');
        countEl.classList.add('positive');
    } else {
        countEl.classList.remove('negative');
        countEl.classList.remove('positive');
    }
}