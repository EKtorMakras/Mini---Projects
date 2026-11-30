import people from './data.js'

// DOM elements
const container = document.querySelector('.slide-container');
const nextBtn = document.querySelector('.next-btn');
const prevBtn = document.querySelector('.prev-btn');


// Set slides
container.innerHTML = people.map((person,slideIndex)=> {

  const {img , name , job, text } = person

  let position = 'next'

  if (slideIndex === 0) {
    position = 'active'
  }

  if (slideIndex === people.length - 1) {
    position = 'last'
  }

  return `
      <article class="slide ${position}">
      <img src=${img} class="img" alt="${name}">

      <h4>${name}</h4>

      <p class="title">${job}</p>

      <p class="text">
        ${text}
      </p>

      <div class="quote-icon">
        <span class="fas fa-quote-right"></span>
      </div>
    </article>
  `
}).join('')


// Button Listeners
nextBtn.addEventListener('click', () => {
  startSlider('next');
})

prevBtn.addEventListener('click', () => {
  startSlider('prev');
})

// Functions
function startSlider(type) {
  const active = document.querySelector('.active');
  const last = document.querySelector('.last');

  let next = active.nextElementSibling

  if (!next) {
    next = container.firstElementChild
  }
  
  active.classList.remove(['active']);
  next.classList.remove(['next']);
  last.classList.remove(['last']);

  if (type === 'prev') {

    active.classList.add('next')

    next.classList.add('last')

    next = active.previousElementSibling

    if (!next) {
      next = container.lastElementChild
    }

    last.classList.add('active')

    return
  }

  active.classList.add('last')
  next.classList.add('active')
  last.classList.add('next')
}
