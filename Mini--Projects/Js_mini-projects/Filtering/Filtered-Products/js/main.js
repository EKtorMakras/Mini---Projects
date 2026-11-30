import products from "./products.js";

// Display products
const productsContainer = document.querySelector(".products-container");
let filteredProducts = [...products];

function displayProducts() {
  if (filteredProducts.length < 1) {
    productsContainer.innerHTML = `<h6 class="no-products">Sorry, no products matched your search</h6>`;
    return;
  }

  productsContainer.innerHTML = filteredProducts
    .map((product) => {
      return `
      <article class="product">
        <img src="${product.image}" alt=""
          class="product-img img">
        <footer>
          <h5 class="product-name">${product.title}</h5>
          <span class="product-price">${product.price}</span>
        </footer>
      </article>
    `;
    })
    .join("");
}

displayProducts();

// Search Input
const form = document.querySelector(".input-form");
const searchInput = document.querySelector(".search-input");

form.addEventListener("submit", (evt) => {
  evt.preventDefault();
});

form.addEventListener("keyup", (evt) => {
  const inputValue = searchInput.value;

  filteredProducts = products.filter((product) => {
    return product.title.toLowerCase().includes(inputValue.toLowerCase());
  });

  displayProducts();
});

// Filter Buttons
const companiesEl = document.querySelector(".companies");

function displayButtons() {
  const buttons = [
    "all",
    ...new Set(
      products.map((product) => {
        return product.company;
      })
    ),
  ];

  companiesEl.innerHTML = buttons
    .map((buttonText) => {
      return `
      <button class="company-btn" data-name="${buttonText}">${buttonText}</button>
    `;
    })
    .join("");
}

displayButtons();

companiesEl.addEventListener("click", (evt) => {
  const el = evt.target;

  if (el.classList.contains("company-btn")) {
    searchInput.value = "";

    if (el.dataset.name === "all") {
      filteredProducts = [...products];
    } else {
      filteredProducts = products.filter((product) => {
        return product.company === el.dataset.name;
      });
    }

    displayProducts();
  }
});
