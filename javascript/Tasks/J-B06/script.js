const form = document.querySelector("#form")
const result = document.querySelector("#result")
form.onsubmit = (event) => {
  event.preventDefault()
  result.textContent = solve()
}
function solve() {
  const password = document.querySelector("#password").value
  const longEnough = password.length >= 8
  const hasCapital = /[A-Z]/.test(password)
  const hasDigit = /[0-9]/.test(password)
  if (longEnough && hasCapital && hasDigit) return "Meets all three rules."
  return "One or more rules are missing."
}
