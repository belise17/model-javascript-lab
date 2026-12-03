
import "./style.css"

import { products } from "./data.js"
import { productCard } from "./templates.js"

document.querySelector("#app").innerHTML = `
  <main class="container">

    <header class="header">
      <div>
        <span class="tag">WEEK 05 · DAY 03</span>
        <h1>Modern JavaScript Lab</h1>
        <p>Destructuring · Spread · Rest · Modules · Templates</p>
      </div>
    </header>

    <section class="intro">
      <h2>Product Explorer</h2>
      <p>Explore our collection of six products built with modern JavaScript.</p>
    </section>

    <section class="product-grid" id="productGrid"></section>

    <footer>
      Built with ES6+ JavaScript · Vite · Tailwind CSS
    </footer>

  </main>
`

const productGrid = document.querySelector("#productGrid")

productGrid.innerHTML = products.map(productCard).join("")
