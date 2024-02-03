import { BASE_URL } from './src/env.js';
import fetchDrinks from './src/fetchDrinks.js';
import displayDrink from './src/displaySingleDrink.js';


document.addEventListener('DOMContentLoaded',presentDrink)




async function presentDrink() {
  const id = localStorage.getItem('drink')

  if (!id) {
    window.location.replace('index.html')
  }

  else {
    const url = `${BASE_URL}/lookup.php?i=${id}`

    const drink = await fetchDrinks(url)
    
    displayDrink(drink)
  }
}