import { getDomElement } from "./utils.js";

export const dom = {
  root: document.documentElement,

  modal: getDomElement('.modal'),
  overlay: getDomElement('.overlay'),

  header: getDomElement('.header'),

  sections: getDomElement('.section', true),

  btnCloseModal: getDomElement('.btn--close-modal'),
  btnsOpenModal: getDomElement('.btn--show-modal', true),

  btnScrollTo: getDomElement('.btn--scroll-to'),
  section1: getDomElement('#section--1'),

  h1: getDomElement('h1'),

  nav: getDomElement('.nav'),
  navLinks: getDomElement('.nav__link', true),
  navLinksWrapper: getDomElement('.nav__links'),

  tabs: getDomElement('.operations__tab', true),
  tabsContainer: getDomElement('.operations__tab-container'),
  operationsContent: getDomElement('.operations__content', true),

  imgTargets: getDomElement('img[data-src', true),

  slider: getDomElement('.slider'),
  slides: getDomElement('.slide', true),
  sliderBtnLeft: getDomElement('.slider__btn--left'),
  sliderBtnRight: getDomElement('.slider__btn--right'),

  dotsWrapper: getDomElement('.dots'),
}