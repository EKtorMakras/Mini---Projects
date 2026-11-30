
// ********** DOM Elements ************ //
const navbar = document.querySelector('#nav')
const topLink = document.querySelector('.top-link')


// ********** Set Date ************ //
const date = document.querySelector(".date");
date.innerHTML = new Date().getFullYear();



// ********** Close links ************ //
const navToggle = document.querySelector('.nav-toggle')
const linksContainer = document.querySelector('.links-container')
const links = document.querySelector('.links')

navToggle.addEventListener('click', () => {
  const containerHeight = linksContainer.getBoundingClientRect().height;  
  const linksHeight = links.getBoundingClientRect().height;  
  
  if (containerHeight === 0) {
    linksContainer.style.height = `${linksHeight}px`;
  }

  else {
    linksContainer.style.height = `0px`;
  }
})


// ********** Fixed navbar / Scroll to top ************ //
window.addEventListener('scroll', () => {
  const scrollHeight = window.scrollY;
  const navHeight = navbar.getBoundingClientRect().height;

  // Nav
  if (scrollHeight > navHeight) {
    navbar.classList.add('fixed-nav');
  }
  else{
    navbar.classList.remove('fixed-nav');
  }

  // Back to Top link
  if (scrollHeight > 500) {
    topLink.classList.add('show-link');
  }
  else{
    topLink.classList.remove('show-link');
  }
})


// ********** Smooth scroll ************ //
const scrollLinks = document.querySelectorAll('.scroll-link');

scrollLinks.forEach((link) => {
  link.addEventListener('click', (evt) => {

    // prevent default
    evt.preventDefault();

    // navigate to specific section
    const id = evt.currentTarget.getAttribute('href');

    const selectedSection = document.querySelector(`${id}`);

    // Calculate Height
    const navHeight = navbar.getBoundingClientRect().height;
    const containerHeight = linksContainer.getBoundingClientRect().height;

    const fixedNav = navbar.classList.contains('fixed-nav');

    let position = selectedSection.offsetTop - navHeight;

    if (!fixedNav) {
      position -= navHeight;
    }

    if (navHeight > 82) {
      position += containerHeight;
    }
    
    window.scrollTo({
      left: 0,
      top: position
    })

    linksContainer.style.height = 0
  })
})