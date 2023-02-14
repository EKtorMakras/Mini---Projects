const numbers = [...document.querySelectorAll('.number')];

numbers.forEach((number) => {
  updateCount(number)
})


function updateCount(el) {
  const value = parseInt(el.dataset.value)
  
  const increment = Math.ceil(value / 70)

  let initialValue = 0;

  const increaseCount = setInterval(() => {
    initialValue += increment

    if (initialValue >= value) {
      el.textContent = `${value}+`
      clearInterval(increaseCount)
      return;
    }

    el.textContent = `${initialValue}+`
  },20)
}