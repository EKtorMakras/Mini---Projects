import { dom } from './DOM.js';
import { initModal } from './modal.js';


//  ================ Init ================ //
document.addEventListener('DOMContentLoaded', initApp);

function initApp() { 
  loadEventListeners();
  initModal();
}


//  ================ Listeners ================ //
function loadEventListeners() { 
  //% --------- Learn More Btn --------- //
  dom.btnScrollTo.addEventListener('click',(evt) =>{
    
    //***  Old Way: 
    // const sec1coords = dom.section1.getBoundingClientRect();

    // window.scrollTo({
    //   left: sec1coords.left + scrollX,
    //   top: sec1coords.top + scrollY,
    //   behavior: 'smooth'
    // });

    //***  New Way: 
    dom.section1.scrollIntoView({
      behavior: 'smooth',
    })
  });

  //% --------- Nav Btns Smooth Scrolling --------- //
  dom.navLinksWrapper.addEventListener('click', function(evt) {
    evt.preventDefault();
    const target = evt.target;

    if(target.classList.contains('nav__link')) {
      const sectionId = target.getAttribute('href');
      const selectedSection = document.querySelector(sectionId);

      selectedSection.scrollIntoView({
        behavior: 'smooth',
      })
    }
  });

  //% --------- Operations tabs --------- //
  dom.tabsContainer.addEventListener('click', function(evt) {
    const selectedBtn = evt.target.closest('.operations__tab');

    if(!selectedBtn) return;

    // Add the class
    dom.tabs.forEach(tab => {
      tab.classList.remove('operations__tab--active');
    });

    selectedBtn.classList.add('operations__tab--active');

    // Show the content
    const currentTabNumber = selectedBtn.dataset.tab;
    const currentContent = document.querySelector(`.operations__content--${currentTabNumber}`);
    
    dom.operationsContent.forEach(content => {
      content.classList.remove('operations__content--active');
    })
    currentContent.classList.add('operations__content--active');
  });

  //% --------- Menu Fade Animation --------- //
  const handleHover = (evt, opacity) => {
    const hoveredLink = evt.target.closest('.nav__link');

    if(!hoveredLink) return;

    const parentNav = hoveredLink.closest('.nav');
    const siblings = parentNav.querySelectorAll('.nav__link');
    const logo = parentNav.querySelector('img');

    siblings.forEach(sibling => {
      if(sibling !== hoveredLink) {
        sibling.style.opacity = opacity;
      }
    });

    logo.style.opacity = opacity;
  };

  dom.nav.addEventListener('mouseover', function(evt) {
    handleHover(evt, 0.5);
  });

  dom.nav.addEventListener('mouseout', function(evt) {
    handleHover(evt, 1);
  });

  //% --------- Sticky Nav --------- //
   //***  Old Way: 
  // const section1Coords = dom.section1.getBoundingClientRect();
 
  // window.addEventListener('scroll', function(evt) {
  //   if(window.scrollY > section1Coords.top) {
  //     dom.nav.classList.add('sticky');
  //   }
  //   else{
  //     dom.nav.classList.remove('sticky');
  //   }
  // });

  //***  New Way (Intersection Observer): 
  const navHeight = dom.nav.offsetHeight;

  const stickyNav = (entries) => {
    const [entry] = entries;
    
    if(!entry.isIntersecting) {
      dom.nav.classList.add('sticky');
    }
    else{
      dom.nav.classList.remove('sticky');
    }
  }

  const headerObserver = new IntersectionObserver(stickyNav, {
    root: null,
    threshold: 0,
    rootMargin: `-${navHeight}px`
  });
  headerObserver.observe(dom.header);

  //% --------- Reveal Section on Scroll --------- //
  const revealSection = (entries, observer) => {
    entries.forEach((entry) => {
      if(entry.isIntersecting) {
        entry.target.classList.remove('hidden');
        observer.unobserve(entry.target);
      }
    })
  };

  const sectionObserver = new IntersectionObserver(revealSection, {
    root: null,
    threshold: 0.15,
  });

  dom.sections.forEach(section => {
    section.classList.add('hidden');
    sectionObserver.observe(section);
  });

  //% --------- Lazy Loading --------- //
  const loadImg = function(entries, observer) {
    const [entry] = entries;
    
    if(!entry.isIntersecting) return;

    // Replace src with data-src
    entry.target.src = entry.target.dataset.src;

    entry.target.addEventListener('load',function(){
      this.classList.remove('lazy-img');
    });

    observer.unobserve(entry.target);
  };

  const imgObserver = new IntersectionObserver(loadImg, {
    root: null,
    threshold: 0,
    rootMargin: '200px'
  });

  dom.imgTargets.forEach(img => {
    imgObserver.observe(img);
  });

  //% --------- Slider --------- //
  let currentSlide = 0;
  const maxSLide = dom.slides.length - 1;

  const goToSlide = (slideNumber) => {
    dom.slides.forEach((slide,i) => {
      slide.style.transform = `translateX(${100 * (i - slideNumber)}%)`;
    });
  }

  const previousSlide = () => {
    if(currentSlide === 0){
      currentSlide = maxSLide;
    }else{
      currentSlide--;
    }

    activateDot(currentSlide);
  }

  const nextSlide = () => {
    if(currentSlide === maxSLide){
      currentSlide = 0;
    }else{
      currentSlide++;
    }

    activateDot(currentSlide);
  }

  goToSlide(0);
  dom.dotsWrapper.innerHTML = createDots();
  activateDot(currentSlide);

  // Next Slide
  dom.sliderBtnRight.addEventListener('click', function() {
    nextSlide();
    goToSlide(currentSlide);
  });

  // Previous Slide
  dom.sliderBtnLeft.addEventListener('click', function() {
    previousSlide();
    goToSlide(currentSlide);
  });

  // Arrow keys
  document.addEventListener('keydown', (evt) => {
    if(evt.key === 'ArrowLeft') previousSlide();
    else if(evt.key === 'ArrowRight') nextSlide();
    goToSlide(currentSlide);
  });

  // Dots
  function createDots() {
   const html =  dom.slides.map((_, i) => {
      return `
        <button class="dots__dot" data-slide="${i}">
        </button>
      `
    }).join('');

    return html;
  }

  function activateDot(slide) {
    document.querySelectorAll('.dots__dot').forEach(dot => {
      dot.classList.remove('dots__dot--active');
    });

    const selectedDot = document.querySelector(`.dots__dot[data-slide="${slide}"]`);
    selectedDot.classList.add('dots__dot--active');
  }

  dom.dotsWrapper.addEventListener('click', (evt) => {
    if(evt.target.classList.contains('dots__dot')) {
      const slide = evt.target.dataset.slide;
      currentSlide = slide;
      activateDot(slide);
      goToSlide(currentSlide);
    }
  })
}