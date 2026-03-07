<script setup>
import { ref, onMounted } from "vue";

const headers = [
  "Section 0",
  "Section 1",
  "Section 2",
  "Section 3",
  "Section 4",
];

const currentSection = ref("");

onMounted(() => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.intersectionRatio > 0) {
        currentSection.value = entry.target.getAttribute("id");
      }
    }),
      {
        rootMargin: "0px 0px -90% 0px",
      };
  });
  const items = document.querySelectorAll("article h3");
  items.forEach((section) => {
    observer.observe(section);
  });
});
</script>

<template>
  <main>
    <article>
      <h1>My article</h1>
      <section v-for="(header, index) in headers" :key="index">
        <h3 :id="index">{{ header }}</h3>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Tempora
          ullam enim voluptatum porro fugiat ipsam, in facere commodi obcaecati
          quo nesciunt animi veniam facilis necessitatibus totam molestias sed?
          Id, placeat? Nulla rerum maxime exercitationem, possimus delectus
          dicta dolore fugit quas dolorem accusantium molestiae ab et repellat
          minus laborum magnam ipsum! Lorem ipsum, dolor sit amet consectetur
          adipisicing elit. Obcaecati harum aperiam unde ducimus at adipisci
          minus voluptatem, ipsa dicta praesentium natus magni sapiente eos
          inventore illo officiis quaerat aliquid? Eligendi autem voluptatum
          ullam labore facilis accusamus? Amet facere, atque quae explicabo,
          repellendus laudantium suscipit a assumenda ipsum, asperiores quo
          accusamus. Eum qui optio neque dolor eius repellat reprehenderit atque
          soluta aliquam corporis temporibus a, nostrum voluptatem quasi
          quibusdam architecto nulla magni cum eligendi rerum. Dolorum tempore
          reiciendis cupiditate at cumque rem veritatis, dolorem maiores est
          vitae eaque quaerat quisquam beatae sunt explicabo debitis eum
          expedita? Voluptatum illo maxime tempore amet.
        </p>
      </section>
    </article>

    <aside>
      <div>
        <a
          v-for="(header, index) in headers"
          :key="`side-${header.id}`"
          :href="`#${index}`"
          :class="{ active: index == currentSection }"
        >
          {{ header }}
        </a>
      </div>
    </aside>
  </main>
</template>

<style>
body {
  padding: 4rem;
}

main {
  display: flex;
  gap: 2rem;
}
section {
  margin-bottom: 100px;
}
article {
  width: 75%;
  margin-bottom: 500px;
}

aside {
  width: 25%;
}

aside > div {
  position: sticky;
  top: 20px;
  padding-left: 2rem;
}

aside > div > a {
  text-decoration: none;
  color: #444;
  display: block;
  padding: 1rem;
  margin-block: 1rem;
  border-left: 1px solid grey;
}

a.active {
  font-weight: bold;
  border-color: red;
}
</style>
