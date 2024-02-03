

function setDrink(section) {
  section.addEventListener('click', (evt) => {
    
    const parent = evt.target.closest('.cocktail')

    if (parent) {
      const id = parent.dataset.id

      localStorage.setItem('drink',id)
    }
  })
}

export default setDrink;