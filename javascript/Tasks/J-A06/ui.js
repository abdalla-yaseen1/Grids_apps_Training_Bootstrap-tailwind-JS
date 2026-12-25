import { products } from "./data.js"
import { formatPrice } from "./utils.js"
const list = document.querySelector("#list")
for (const product of products) {
  const row = document.createElement("li")
  row.textContent = product.name + " · " + formatPrice(product.price)
  list.append(row)
}
