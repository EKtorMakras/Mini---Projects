import { dom } from './DOM.js';
import { testimonials } from "./data.js";



//  ================ Variables ================ //
let idx = 0;
let timeout;


//  ================ Init ================ //
document.addEventListener('DOMContentLoaded', initApp());


function initApp() { 
  updateTestimonials();
}



//  ================ General ================ //
function updateTestimonials() { 
  clearTimeout(timeout);
  const { author, imgUrl, text } = testimonials[idx];

  dom.para.textContent = text;
  dom.author.textContent = author;
  dom.img.src = imgUrl;

  idx++;
  if (idx === testimonials.length) { 
    idx = 0;
  }

  timeout = setTimeout(() => {
    updateTestimonials();
  }, 4000);
}
