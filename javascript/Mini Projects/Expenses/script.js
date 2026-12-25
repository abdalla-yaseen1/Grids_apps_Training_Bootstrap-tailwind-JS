const form = document.querySelector("#form")
const list = document.querySelector("#list")
const message = document.querySelector("#message")
const text = document.querySelector("#text")
const amount = document.querySelector("#amount")
const category = document.querySelector("#category")
const total = document.querySelector("#total")
let items = []

// نبني القائمة من البيانات الحالية بعد كل تغيير
function render() {
  list.replaceChildren()
  items.forEach((item, index) => {
    const row = document.createElement("li")
    row.textContent = item.text + " · " + item.category + " · $" + item.amount.toFixed(2)

    const remove = document.createElement("button")
    remove.textContent = "Delete"
    remove.onclick = () => {
      items.splice(index, 1)

      render()
    }
    row.append(remove)
    list.append(row)
  })
  if (!list.children.length) list.textContent = "No items to show."
  total.textContent = "Total: $" + items.reduce((sum, item) => sum + item.amount, 0).toFixed(2)
}

// نقرأ الحقول عند إرسال النموذج
form.onsubmit = (event) => {
  event.preventDefault()
  message.textContent = ""
  const name = text.value.trim()
  if (!name) {
    message.textContent = "Enter a value."
    return
  }
  const item = { text: name, amount: amount.valueAsNumber, category: category.value }
  items.push(item)
  form.reset()

  render()
}

render()
