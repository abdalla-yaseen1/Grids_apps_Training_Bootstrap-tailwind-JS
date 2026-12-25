const form = document.querySelector("#form")
const result = document.querySelector("#result")
form.onsubmit = (event) => {
  event.preventDefault()
  result.textContent = solve()
}

function solve() {
  const a = document.querySelector("#a").valueAsNumber
  const b = document.querySelector("#b").valueAsNumber
  const op = document.querySelector("#op").value
  switch (op) {
    case "+": return a + b
    case "-": return a - b
    case "*": return a * b
    case "/":
      if (b === 0) return "Cannot divide by zero."
      return a / b
  }
}
