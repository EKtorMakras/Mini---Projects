const btns = document.querySelectorAll('.question-btn');
const questions = document.querySelectorAll('.question');

//@ ***** With Dom Traversal *****//
// btns.forEach((btn) => {
//   btn.addEventListener('click', (evt) => {
//     evt.currentTarget.parentElement.parentElement.classList.toggle('show-text')
//   })
// })

questions.forEach(question => {

  const btn = question.querySelector('.question-btn');

  btn.addEventListener('click', () => {

    questions.forEach(item => {
      if (item !== question) {
        item.classList.remove('show-text')
      }
    })

    question.classList.toggle('show-text')
  })
})  