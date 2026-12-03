
export function productCard({
  name,
  price,
  category,
  image
}) {
  return `
    <article class="product-card">
      <img src="${image}" alt="${name}" />

      <div class="product-info">
        <span class="category">${category}</span>

        <h3>${name}</h3>

        <p class="price">
          ${price.toLocaleString()} RWF
        </p>

        <button class="product-btn">
          View Product
        </button>
      </div>
    </article>
  `
}
