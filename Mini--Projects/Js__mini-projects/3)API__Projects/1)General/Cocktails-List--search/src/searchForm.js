import { BASE_URL } from "./env.js"

import get from './getElement.js'
import presentDrinks from './presentDrinks.js'

const searchForm = get('.search-form')
const searchInput = get('#search-input')
let timeout;

searchForm.addEventListener('submit', (evt) => {
  evt.preventDefault()
})

searchForm.addEventListener('keyup', (evt) => {
  evt.preventDefault()

  const value = searchInput.value
  
  // if (!value) return;
 
    if (timeout) {
      clearTimeout(timeout)
    }

    timeout = setTimeout(() => {
        const url = `${BASE_URL}/search.php?s=${value}`
        presentDrinks(url)
      },500)
    
  
})