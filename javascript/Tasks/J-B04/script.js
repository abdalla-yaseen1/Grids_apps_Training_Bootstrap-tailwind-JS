const form = document.querySelector("#form")
const result = document.querySelector("#result")
form.onsubmit = (event) => {
  event.preventDefault()
  result.textContent = solve()
}

function solve() {
  const employee = {
    name: "Ahmad",
    salary: document.querySelector("#salary").valueAsNumber,
    bonus: document.querySelector("#bonus").valueAsNumber,
    deductions: document.querySelector("#deductions").valueAsNumber
  }

  // افتح Console لترى الفرق بين نوع الاسم ونوع الراتب
  console.log("Name:", typeof employee.name)
  console.log("Salary:", typeof employee.salary)

  const gross = employee.salary + employee.bonus
  if (employee.deductions > gross) return "Deductions exceed the gross salary."
  const net = gross - employee.deductions
  const today = new Date().toLocaleDateString("en-GB")
  return employee.name + " · " + today + " | Gross: " + gross.toFixed(2) + " | Net: " + net.toFixed(2)
}
