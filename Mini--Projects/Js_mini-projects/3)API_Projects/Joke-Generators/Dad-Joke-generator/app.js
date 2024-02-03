const btn = document.querySelector('.btn');
const result = document.querySelector('.result');

const URL = `https://icanhazdadjoke.com`

btn.addEventListener('click', () => {
  fetchJoke()
})


async function fetchJoke() {

  result.textContent = 'Loading...'

  try {
    const response = await fetch(URL, {
      headers: {
        'Accept': 'application/json',
        'User-Agent': 'jokes app'
      },
    })

    if (!response.ok) {
      throw new Error(response.message || 'There was an error')
    }
    
    const data = await response.json()

    result.textContent = data.joke
  }

  catch (err) {
    result.textContent = err.message  || 'An error occured'
  }
  
  
  
}