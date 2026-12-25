const filter = document.querySelector("#filter")
const list = document.querySelector("#list")
const previous = document.querySelector("#previous")
const next = document.querySelector("#next")
const number = document.querySelector("#number")
const orders = [
  { name: "Ahmad", status: "Confirmed" },
  { name: "Sara", status: "Pending" },
  { name: "Omar", status: "Confirmed" },
  { name: "Noor", status: "Pending" },
  { name: "Hala", status: "Confirmed" },
  { name: "Ibrahim", status: "Pending" },
]
let page = 1
const size = 2
function render() {
  const visible = orders.filter((order) => filter.value === "All" || order.status === filter.value)
  const pages = Math.ceil(visible.length / size)
  const start = (page - 1) * size
  list.replaceChildren()
  for (const order of visible.slice(start, start + size)) {
    const row = document.createElement("li")
    row.textContent = order.name + " · " + order.status
    list.append(row)
  }
  number.textContent = page + " / " + pages
  previous.disabled = page === 1
  next.disabled = page === pages
}
previous.onclick = () => {
  page--
  render()
}
next.onclick = () => {
  page++
  render()
}
filter.onchange = () => {
  page = 1
  render()
}
render()
