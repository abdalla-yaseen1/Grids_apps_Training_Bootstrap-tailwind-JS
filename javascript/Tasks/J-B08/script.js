const form = document.querySelector("#form")
const result = document.querySelector("#result")
form.onsubmit = (event) => {
  event.preventDefault()
  result.textContent = solve()
}

function searchByName(names, word) {
  return names.filter(name => name.toLowerCase().includes(word.toLowerCase()))
}

function solve() {
  const names = ["Ahmad", "Sara", "Omar", "Lina"]
  const word = document.querySelector("#word").value.trim()
  if (!word) return "Enter a name."
  const matches = searchByName(names, word)
  if (matches.length === 0) return "No matches."
  return matches.join(", ")
}
