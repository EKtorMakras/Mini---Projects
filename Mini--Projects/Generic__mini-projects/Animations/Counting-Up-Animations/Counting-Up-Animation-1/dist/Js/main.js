const statNumbers = document.querySelectorAll('.stat__number');


statNumbers.forEach(numberEl => {
  numberEl.innerText = "0"
  incrementCounter()

  function incrementCounter() {
    let currentNum = Number(numberEl.innerText)
    const maxNum = numberEl.getAttribute('data-ceil')

    const increment = maxNum / 15

    currentNum += Math.ceil (increment)
    

    if (currentNum < maxNum) {
      numberEl.innerText = currentNum
      setTimeout(() => {
        incrementCounter()
      }, 40);
    } else {
      numberEl.innerText = maxNum
    }
  }
})