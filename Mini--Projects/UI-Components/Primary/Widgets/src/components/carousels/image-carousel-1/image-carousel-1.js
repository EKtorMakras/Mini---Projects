import { BaseComponent, defineComponent } from "../../base/base-component.js";
import markup from "./image-carousel-1.html?raw";
import "./image-carousel-1.scss";

const DEFAULT_INTERVAL = 3000;

/**
 * Image carousel, based on Carousels-Sliders/Images/Image-Carousel-2--autoslide.
 * - The tag's child <img> elements are the slides.
 * - `autoplay`: move to the next image every `interval` ms (default 3000).
 * - Autoplay pauses on hover or focus and stays off with prefers-reduced-motion.
 */
class ImageCarousel1 extends BaseComponent {
  #current = 0;
  #timer = null;
  #track;
  #slides = [];

  constructor() {
    super(markup);
  }

  setup() {
    const slider = this.querySelector(".imageCarousel1__slider");
    this.#track = this.querySelector(".imageCarousel1__track");
    this.#slides = [...this.#track.querySelectorAll("img")];

    this.querySelector(".imageCarousel1__btn--prev").addEventListener("click", () => this.#show(this.#current - 1));
    this.querySelector(".imageCarousel1__btn--next").addEventListener("click", () => this.#show(this.#current + 1));

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (this.hasAttribute("autoplay") && !reducedMotion) {
      ["mouseenter", "focusin"].forEach((type) => slider.addEventListener(type, () => this.#stop()));
      ["mouseleave", "focusout"].forEach((type) => slider.addEventListener(type, () => this.#start()));
      this.#start();
    }

    this.#show(0);
  }

  disconnectedCallback() {
    this.#stop();
  }

  #show(index) {
    const count = this.#slides.length;
    this.#current = (index + count) % count;
    this.#track.style.transform = `translateX(-${this.#current * 100}%)`;

    this.#slides.forEach((slide, slideIndex) => {
      slide.setAttribute("aria-hidden", String(slideIndex !== this.#current));
    });
  }

  #start() {
    const interval = Number(this.getAttribute("interval") ?? DEFAULT_INTERVAL);
    this.#stop();
    this.#timer = setInterval(() => this.#show(this.#current + 1), interval);
  }

  #stop() {
    clearInterval(this.#timer);
    this.#timer = null;
  }
}

defineComponent("image-carousel-1", ImageCarousel1);
