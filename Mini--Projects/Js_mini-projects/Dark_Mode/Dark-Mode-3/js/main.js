import articles from "./data.js";

const toggleBtn = document.querySelector(".btn");
const articlesContainer = document.querySelector(".articles");

toggleBtn.addEventListener("click", () => {
  document.documentElement.classList.toggle("dark-theme");
});

const articlesData = articles
  .map((article) => {
    const formattedDate = moment(article.date).format("MMMM Do, YYYY");

    return `
      <article class="post">
      <h2>${article.title}</h2>
      <div class="post-info">
        <span>${formattedDate}</span>
        <span>${article.length} min read</span>
      </div>

      <p>
        ${article.snippet}
      </p>
    </article>
  `;
  })
  .join("");

articlesContainer.innerHTML = articlesData;
