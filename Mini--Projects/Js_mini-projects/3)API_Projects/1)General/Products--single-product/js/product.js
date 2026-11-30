// ***** API Data ***** //
const BASE_URL = "https://course-api.com";

const params = new URLSearchParams(window.location.search);
const productId = params.get("id");

const endpoints = {
  singleProduct: `${BASE_URL}/javascript-store-single-product?id=${productId}`,
};

// ***** DOM Elements ***** //
const productEl = document.querySelector(".product");

// ***** Init app ***** //
document.addEventListener("DOMContentLoaded", () => {
  startApp();
});

// ***** Functions ***** //
async function startApp() {
  const data = await fetchProduct();
  displayProduct(data);
}

function displayProduct(product) {
  const { company, colors, description, name: title, price, image } = product.fields;

  const [{ url: imgUrl }] = image;

  const formatPrice = price / 100;

  //  Colors List
  const colorsList = colors
    .map((color) => {
      return `
  <span class="product-color" style="background: ${color};"></span>
  `;
    })
    .join("");

  document.title = title.toUpperCase();

  productEl.innerHTML = `
    <div class="product-wrapper">
      <img src="${imgUrl}" class="img" alt="${title}">

      <div class="product-info">
        <h3>${title}</h3>
        <h5>${company}</h5>
        <span>$${formatPrice}</span>
        <div class="colors">
          ${colorsList}
        </div>

        <p>
          ${description}
        </p>

        <button class="btn">add to cart</button>
      </div>
    </div>
  `;
}

// ***** Fetch ***** //

async function fetchProduct() {
  try {
    productEl.innerHTML = `<div class="loading"></div>`;

    const response = await fetch(endpoints.singleProduct);
    const data = await response.json();

    return data;
  } catch (err) {
    console.log(err);
    productEl.innerHTML = `<p class="error">there was an error</p>`;
  }
}
