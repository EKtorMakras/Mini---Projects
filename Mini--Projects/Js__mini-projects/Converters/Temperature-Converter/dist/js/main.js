import { dom } from './DOM.js';



document.addEventListener('DOMContentLoaded', initApp());


function initApp() { 
  loadEventListeners();
}




//  ================ Listeners ================ //
function loadEventListeners() { 
  dom.inputs.forEach(input => {
    input.addEventListener('input', calcTemp)
  });
}




//  ================ Calculate ================ //
function calcTemp(evt) { 
  const currentValue = Number(evt.target.value);

  switch (evt.target.name) {
    case "celsius":
      dom.kelvin.value = (currentValue + 273.32).toFixed(2);
      dom.fahrenheit.value = (currentValue * 1.8 + 32).toFixed(2);
      break;
    
    case "fahrenheit":
      dom.celsius.value = ((currentValue - 32) / 1.8).toFixed(2);
      dom.kelvin.value = ((currentValue - 32) / 1.8 + 273.32).toFixed(2);
      break;

    case "kelvin":
    dom.celsius.value = (currentValue - 273.32).toFixed(2);
    dom.fahrenheit.value = ((currentValue - 273.32) * 1.82 + 32).toFixed(2);
    break;

    default:
      break;
  }
}

