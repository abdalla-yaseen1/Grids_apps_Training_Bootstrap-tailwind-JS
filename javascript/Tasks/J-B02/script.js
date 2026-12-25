const form = document.querySelector("#form")
const result = document.querySelector("#result")
form.onsubmit = (event) => {
  event.preventDefault()
  result.textContent = solve()
}

function grade(score) {
  if (score >= 90) return "A"
  if (score >= 80) return "B"
  if (score >= 70) return "C"
  if (score >= 60) return "D"
  return "F"
}

function solve() {
  const score = document.querySelector("#score").valueAsNumber
  const status = score >= 60 ? "Pass" : "Fail"
  return grade(score) + " · " + status
}
