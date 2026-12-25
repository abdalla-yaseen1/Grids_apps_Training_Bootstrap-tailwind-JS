const form = document.querySelector("#form")
const save = document.querySelector("#save")
const list = document.querySelector("#list")
const message = document.querySelector("#message")
const text = document.querySelector("#text")
const price = document.querySelector("#price")
const category = document.querySelector("#category")
const search = document.querySelector("#search")
const filter = document.querySelector("#filter")
const cancel = document.querySelector("#cancel")
let items = []
let editing = -1 // لا يوجد عنصر قيد التعديل

// نبني القائمة من البيانات الحالية بعد كل تغيير
function render() {
  list.replaceChildren()
  items.forEach((item, index) => {
    const row = document.createElement("li")

    if (filter.value !== "All" && item.category !== filter.value) return
    if (!item.text.toLowerCase().includes(search.value.toLowerCase().trim())) return
    row.textContent = item.text + " · " + item.category + " · $" + item.price.toFixed(2)
    const edit = document.createElement("button")
    edit.textContent = "Edit"
    edit.onclick = () => {
      editing = index
      text.value = item.text
      price.value = item.price
      category.value = item.category
      save.textContent = "Save"
      cancel.hidden = false
    }
    row.append(edit)
    const remove = document.createElement("button")
    remove.textContent = "Delete"
    remove.onclick = () => {
      items.splice(index, 1)
      resetForm()
      render()
    }
    row.append(remove)
    list.append(row)
  })
  if (!list.children.length) list.textContent = "No items to show."
}

function resetForm() {
  editing = -1
  form.reset()
  cancel.hidden = true
  save.textContent = "Add"
}
cancel.onclick = resetForm

// نقرأ الحقول عند إرسال النموذج
form.onsubmit = (event) => {
  event.preventDefault()
  message.textContent = ""
  const name = text.value.trim()
  if (!name) {
    message.textContent = "Enter a value."
    return
  }
  const item = { text: name, price: price.valueAsNumber, category: category.value }
  if (editing === -1) items.push(item)
  else items[editing] = item
  resetForm()

  render()
}
search.oninput = render
filter.onchange = render
render()
