const tabs = document.querySelector('.tabs');
const btns = document.querySelectorAll('.tabs-btn');
const articles = document.querySelectorAll('.tabs-content__step');


tabs.addEventListener('click', (e) =>
{
    const id = e.target.dataset.id;

    if (id) {
        btns.forEach((btn) =>
        {
            btn.classList.remove('live');
        })
        e.target.classList.add('live');

        articles.forEach((article) =>
        {
            article.classList.remove('live');
        })

        const currentArticle = document.getElementById(id);
        currentArticle.classList.add('fade-in','live');
    }
})