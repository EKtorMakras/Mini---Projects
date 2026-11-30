// ***** API Data ***** //
const BASE_URL = "https://course-api.com";

const endpoints = {
  products: `${BASE_URL}/javascript-store-products`,
};

// ***** DOM Elements ***** //
const productsEl = document.querySelector(".products-center");
const productEl = document.querySelector(".product");

// ***** Init app ***** //
document.addEventListener("DOMContentLoaded", () => {
  startApp();
});

// ***** Functions ***** //
async function startApp() {
  const data = await fetchProducts();
  displayProducts(data);
}

function displayProducts(list) {
  const productsList = list
    .map((product) => {
      const {
        id,
        fields: { name: title, price, image },
      } = product;
      const [{ url: imgUrl }] = image;

      const formatPrice = price / 100;

      return `
        <a href="product.html?id=${id}" class="single-product">
          <img src="${imgUrl}" class="single-product-img img" alt="${title}">
          <footer>
            <h5 class="name">${title}</h5>
            <span class="price">$${formatPrice}</span>
          </footer>
        </a>
    `;
    })
    .join("");

  productsEl.innerHTML = `
  <div class="products-container">
    ${productsList}
  </div>
  `;
}

// ***** Fetch ***** //
async function fetchProducts() {
  productsEl.innerHTML = `<div class="loading"></div>`;

  try {
    const response = await fetch(endpoints.products);
    const data = await response.json();

    return data;
  } catch (err) {
    console.log(err);
    productsEl.innerHTML = `<p class="error">there was an error</p>`;
  }
}
