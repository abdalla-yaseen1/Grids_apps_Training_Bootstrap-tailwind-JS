const filter = document.querySelector("#filter")
const message = document.querySelector("#message")
const list = document.querySelector("#list")
let items = []
function render() {
  list.replaceChildren()
  for (const item of items) {
    if (filter.value !== "All" && item.category !== filter.value) continue

    const row = document.createElement("li")
    const details = document.createElement("details")
    const summary = document.createElement("summary")
    summary.textContent = item.name + " · $" + item.price
    details.append(summary, item.category + " · " + item.description)
    row.append(details)
    list.append(row)
  }
  message.textContent = list.children.length ? "" : "No matching products."
}

async function getData(url) {
  const response = await fetch(url)
  if (!response.ok) throw new Error("HTTP " + response.status)
  return response.json()
}

async function start() {
  message.textContent = "Loading products..."
  try {
    items = await getData("/api/products")
    render()
    filter.onchange = render
  } catch {
    message.textContent = "Cannot load products. Open this exercise through the local server."
  }
}
start()
