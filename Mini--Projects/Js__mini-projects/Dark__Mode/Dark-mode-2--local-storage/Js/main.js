const inputEl = document.querySelector('#dark-mode-input');
const titleEl = document.querySelector('#dark-mode-title');

inputEl.checked = JSON.parse(localStorage.getItem('mode'));

updateBody();

function updateBody()
{
    if (inputEl.checked === true) {
        document.body.style.backgroundColor = '#313131';
        titleEl.style.color = '#c9c9c9';
    } else {
        document.body.style.backgroundColor = '#ffffd2';
        titleEl.style.color = '#333';
    }
}

inputEl.addEventListener('input', () =>
{
    updateBody();
    updateLocalStorage();
})


function updateLocalStorage()
{
    localStorage.setItem('mode',JSON.stringify(inputEl.checked))
}