const form = document.querySelector("#form")
const result = document.querySelector("#result")
form.onsubmit = (event) => {
  event.preventDefault()
  result.textContent = solve()
}
function solve() {
  const values = document.querySelector("#numbers").value.split(",")
  let min = Number(values[0])
  let max = min
  let total = 0
  for (const value of values) {
    const n = Number(value)
    if (!value.trim() || !Number.isFinite(n)) return "Enter numbers separated by commas."
    if (n < min) min = n
    if (n > max) max = n
    total += n
  }
  return "Min: " + min + " | Max: " + max + " | Average: " + (total / values.length).toFixed(2)
}
