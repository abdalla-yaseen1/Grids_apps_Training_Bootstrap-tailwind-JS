const filter = document.querySelector("#filter")
const message = document.querySelector("#message")
const list = document.querySelector("#list")
const search = document.querySelector("#search")
let items = []
function render() {
  list.replaceChildren()
  for (const item of items) {
    if (filter.value !== "All" && item.region !== filter.value) continue
    if (!item.name.toLowerCase().includes(search.value.trim().toLowerCase())) continue
    const row = document.createElement("li")
    row.textContent = item.name + " · " + item.region
    list.append(row)
  }
  message.textContent = list.children.length ? "" : "No matching countries."
}

async function getData(url) {
  const response = await fetch(url)
  if (!response.ok) throw new Error("HTTP " + response.status)
  return response.json()
}

async function start() {
  message.textContent = "Loading countries..."
  try {
    items = await getData("/api/countries")
    render()
    filter.onchange = render
    search.oninput = render
  } catch {
    message.textContent = "Cannot load countries. Open this exercise through the local server."
  }
}
start()
