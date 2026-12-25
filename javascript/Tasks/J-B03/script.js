const form = document.querySelector("#form")
const result = document.querySelector("#result")
form.onsubmit = (event) => {
  event.preventDefault()
  result.textContent = solve()
}

function calculateDiscount(price, rate) {
  return price - price * rate / 100
}

function solve() {
  const price = document.querySelector("#price").valueAsNumber
  const rate = document.querySelector("#rate").valueAsNumber
  return "Final price: " + calculateDiscount(price, rate).toFixed(2)
}
