const form = document.querySelector("#form")
const save = document.querySelector("#save")
const list = document.querySelector("#list")
const text = document.querySelector("#text")
const score = document.querySelector("#score")
const grade = document.querySelector("#grade")
const filter = document.querySelector("#filter")
const cancel = document.querySelector("#cancel")
let items = []
let editing = -1 // لا يوجد عنصر قيد التعديل

// نبني القائمة من البيانات الحالية بعد كل تغيير
function render() {
  list.replaceChildren()
  items.forEach((item, index) => {
    const row = document.createElement("li")

    const mark = letter(item.score)
    const state = item.score >= 60 ? "Pass" : "Fail"
    if (grade.value !== "All" && grade.value !== mark) return
    if (filter.value !== "All" && filter.value !== state) return
    row.textContent = item.text + " · " + item.score + " · " + mark + " · " + state
    const edit = document.createElement("button")
    edit.textContent = "Edit"
    edit.onclick = () => {
      editing = index
      text.value = item.text
      score.value = item.score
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
  const name = text.value.trim()
  const item = { text: name, score: score.valueAsNumber }
  if (editing === -1) items.push(item)
  else items[editing] = item
  resetForm()

  render()
}

function letter(score) {
  if (score >= 90) return "A"
  if (score >= 80) return "B"
  if (score >= 70) return "C"
  if (score >= 60) return "D"
  return "F"
}
grade.onchange = render
filter.onchange = render
render()
