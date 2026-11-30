const url = `https://en.wikipedia.org/w/api.php?action=query&list=search&srlimit=20&format=json&origin=*&srsearch=`;

// const page_url = `href=http://en.wikipedia.org/?curid=${pageid}`;

// Elements
const formEl = document.querySelector(".form");
const inputEl = document.querySelector(".form-input");
const resultsEl = document.querySelector(".results");

// Listeners
formEl.addEventListener("submit", (evt) => {
  evt.preventDefault();

  const value = inputEl.value;

  if (!value) {
    resultsEl.innerHTML = `<div class="error">Please enter a valid search term</div>`;
    return;
  }

  fetchPages(value);
});

// Functions
async function fetchPages(searchValue) {
  resultsEl.innerHTML = `<div class="loading"></div>`;

  try {
    const response = await fetch(`${url}${searchValue}}`);
    const data = await response.json();
    const results = data.query.search;

    if (results.length < 1) {
      resultsEl.innerHTML = `<div class="error">No results found. Please try again</div>`;
      return;
    }

    renderResults(results);
  } catch (error) {
    resultsEl.innerHTML = `<div class="error">There was error</div>`;
  }
}

function renderResults(list) {
  const cardList = list
    .map((item) => {
      const { title, snippet, pageid } = item;

      return `
    <a href="http://en.wikipedia.org/?curid=${pageid}" target="_blank">
      <h4>${title}</h4>
      <p>${snippet}</p>
    </a>
    `;
    })
    .join("");

  resultsEl.innerHTML = `<div class="articles">${cardList}</div>`;
}
