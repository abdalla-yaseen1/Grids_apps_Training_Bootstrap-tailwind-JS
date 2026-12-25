const form = document.querySelector("#form")
const save = document.querySelector("#save")
const list = document.querySelector("#list")
const message = document.querySelector("#message")
const text = document.querySelector("#text")
const search = document.querySelector("#search")
const cancel = document.querySelector("#cancel")
let items = []
let editing = -1 // لا يوجد عنصر قيد التعديل
const key = "olivia-Notes"
try {
  const saved = JSON.parse(localStorage.getItem(key) || "[]")
  if (!Array.isArray(saved) || !saved.every((item) => item && typeof item.text === "string"))
    throw new Error("Invalid data")
  items = saved
} catch {
  message.textContent = "Cannot load saved items. Check browser storage."
  save.disabled = true
}

function store() {
  try {
    localStorage.setItem(key, JSON.stringify(items))
    message.textContent = ""
  } catch {
    message.textContent = "Storage is unavailable. Changes are temporary."
  }
}

// نبني القائمة من البيانات الحالية بعد كل تغيير
function render() {
  list.replaceChildren()
  items.forEach((item, index) => {
    const row = document.createElement("li")

    if (!item.text.toLowerCase().includes(search.value.trim().toLowerCase())) return
    row.textContent = item.text + " "
    const edit = document.createElement("button")
    edit.textContent = "Edit"
    edit.onclick = () => {
      editing = index
      text.value = item.text
      save.textContent = "Save"
      cancel.hidden = false
    }
    row.append(edit)
    const remove = document.createElement("button")
    remove.textContent = "Delete"
    remove.onclick = () => {
      items.splice(index, 1)
      resetForm()
      store()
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
  const item = { text: name }
  if (editing === -1) items.push(item)
  else items[editing] = item
  resetForm()
  store()
  render()
}
search.oninput = render
render()
