const modal = document.querySelector('.modal');
const overlay = document.querySelector('.overlay');
const btnCloseModal = document.querySelector('.close-modal');
const btnOpenModal = document.querySelectorAll('.show-modal');


function closeModal() {
    modal.classList.add('hidden');
    overlay.classList.add('hidden');
}

function openModal() {
    modal.classList.remove('hidden');
    overlay.classList.remove('hidden');
}


btnOpenModal.forEach(btn => {
    btn.addEventListener('click', openModal)
});


btnCloseModal.addEventListener('click', closeModal)

overlay.addEventListener('click', closeModal)

window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal()
    }
})