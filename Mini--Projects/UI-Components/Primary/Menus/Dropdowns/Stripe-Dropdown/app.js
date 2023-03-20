import sublinks from "./data.js";


// Dom Elements
const toggleBtn = document.querySelector('.toggle-btn');
const closeBtn = document.querySelector('.close-btn');
const sideWrapper = document.querySelector('.sidebar-wrapper');
const sidebar = document.querySelector('.sidebar-links  ');

const linkBtns = [...document.querySelectorAll('.link-btn')]

const submenu = document.querySelector('.submenu');
const hero = document.querySelector('.hero');
const nav = document.querySelector('.nav');


// Hide/Show Sidebar
toggleBtn.addEventListener('click', () => {
  sideWrapper.classList.add('show')
})

closeBtn.addEventListener('click', () => {
  sideWrapper.classList.remove('show')
})


// Set Sidebar Content
sidebar.innerHTML = sublinks.map(item => {
  const { page , links } = item;

  const sublist = links.map(link => {

    const { label , icon , url } = link

    return `
      <a href="${ url }">
        <i class="${ icon }"></i>
        ${ label }
      </a>
    `
  }).join('')


  return `
    <article>

      <h4>${ page }</h4>

      <div class="sidebar-sublinks">
        ${ sublist }
      </div>
      
    </article>
  `
}).join('')


linkBtns.forEach(btn => {
  btn.addEventListener('mouseover', function (evt) {

    const text = evt.currentTarget.textContent;

    const tempBtnCoords = evt.currentTarget.getBoundingClientRect();
    
    const bottom = tempBtnCoords.bottom - 3;
    const center = (tempBtnCoords.left + tempBtnCoords.right) / 2;


    const tempPage = sublinks.find(({ page }) => page === text )

    if (tempPage) {

      const {page, links} = tempPage

      let columns = `col-${ links.length }`;
      if (links.length > 4) {
        columns = 4;
      }
      
      const linksList = links.map(link => {
        const { label , icon , url } = link

        return `
          <a href="${ url }">
            <i class="${ icon }"></i>
            ${ link.label }
          </a>
        `
      }).join('')
     
      submenu.innerHTML = `
        <section>
          <h4>${ page }</h4>

          <div class="submenu-center ${ columns }">
              ${ linksList }
          </div>
        </section>
      `

      submenu.style.left = `${ center }px`
      submenu.style.top = `${ bottom }px`
      submenu.classList.add('show')
    }
  })
})


// Hide Submenu
hero.addEventListener('mouseover', function (evt) {
  submenu.classList.remove('show')
})

nav.addEventListener('mouseover', function (evt) {
  if (!evt.target.classList.contains('link-btn')) {
    submenu.classList.remove('show')
  }
})