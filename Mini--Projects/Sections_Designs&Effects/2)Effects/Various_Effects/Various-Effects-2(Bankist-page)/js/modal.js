import { dom } from './DOM.js';

export function initModal() {
  loadModalListeners();
}

const openModal = function (evt) {
  evt.preventDefault();
  dom.modal.classList.remove('hidden');
  dom.overlay.classList.remove('hidden');
};

const closeModal = function () {
  dom.modal.classList.add('hidden');
  dom.overlay.classList.add('hidden');
};

const loadModalListeners = function () {
  dom.btnsOpenModal.forEach(btn => {
    btn.addEventListener('click', openModal);
  });

  dom.btnCloseModal.addEventListener('click', closeModal);
  dom.overlay.addEventListener('click', closeModal);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !dom.modal.classList.contains('hidden')) {
      closeModal();
    }
  });
}