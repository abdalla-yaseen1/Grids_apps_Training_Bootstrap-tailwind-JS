const form = document.querySelector("#form")
const result = document.querySelector("#result")
form.onsubmit = (event) => {
  event.preventDefault()
  result.textContent = solve()
}
function solve() {
  const cart = [
    { price: 12, quantity: document.querySelector("#oil").valueAsNumber },
    { price: 3, quantity: document.querySelector("#soap").valueAsNumber },
  ]
  let total = 0
  for (const item of cart) total += item.price * item.quantity
  return "Total: $" + total.toFixed(2)
}
