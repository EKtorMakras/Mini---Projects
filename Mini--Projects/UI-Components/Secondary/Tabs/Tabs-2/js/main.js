const btns = document.querySelectorAll('.tab-btn');
const about = document.querySelector('.about');
const articles = document.querySelectorAll('.content');

about.addEventListener('click', (evt) => {
  const id = evt.target.dataset.id;

  if (id) {

    btns.forEach((btn) => {
      btn.classList.remove('active');
      evt.target.classList.add('active');
    })

    articles.forEach((article) => {
      article.classList.remove('active');
    })

    const element = document.querySelector(`#${id}`);

    element.classList.add('active');
  }
});