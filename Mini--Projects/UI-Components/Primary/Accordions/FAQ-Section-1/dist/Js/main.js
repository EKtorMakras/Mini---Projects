const questions = document.querySelectorAll('.question')

questions.forEach((question) =>
{
    const btn = question.querySelector('.question__btn')
    const text = question.querySelector('.question__text');
    

    btn.addEventListener('click', () =>
    {
        btn.classList.toggle('show');

        text.classList.toggle('show');
    })
})