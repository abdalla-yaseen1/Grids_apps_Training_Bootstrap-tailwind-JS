// عناصر الصفحة
const form = document.querySelector("#form")
const product = document.querySelector("#product")
const category = document.querySelector("#category")
const stock = document.querySelector("#stock")
const save = document.querySelector("#save")
const cancel = document.querySelector("#cancel")
const message = document.querySelector("#message")
const search = document.querySelector("#search")
const filter = document.querySelector("#filter")
const list = document.querySelector("#list")

const key = "olivia-inventory"
let products = []
let editing = null // null تعني أننا نضيف منتجاً جديداً

function valid(item) {
  if (!item || typeof item.name !== "string") return false
  if (!item.name.trim() || item.name.length > 60) return false
  if (!["Oil", "Packaging", "Supplies"].includes(item.category)) return false
  return Number.isInteger(item.stock) && item.stock >= 0 && item.stock <= 1000000
}

// نقرأ القائمة عند فتح الصفحة. إذا كانت البيانات تالفة نحميها من الاستبدال.
function loadProducts() {
  try {
    const data = localStorage.getItem(key)
    if (data !== null) {
      const saved = JSON.parse(data)
      if (!Array.isArray(saved) || !saved.every(valid)) throw new Error("Invalid inventory")
      products = saved
    }
    message.textContent = ""
  } catch {
    message.textContent = "Cannot read inventory. Check browser storage before adding data."
    save.disabled = true
    return
  }
  render()
}

// الإضافة والتعديل والحذف تستخدم نفس دالة الحفظ
function store(next) {
  try {
    localStorage.setItem(key, JSON.stringify(next))
  } catch {
    message.textContent = "Could not save. Check browser storage and retry."
    return
  }
  products = next
  message.textContent = "Inventory saved."
  resetForm()
  render()
}

function resetForm() {
  editing = null
  form.reset()
  save.textContent = "Add product"
  cancel.hidden = true
}

function editProduct(index) {
  const item = products[index]
  editing = index
  product.value = item.name
  category.value = item.category
  stock.value = item.stock
  save.textContent = "Save changes"
  cancel.hidden = false
  product.focus()
}

function deleteProduct(index) {
  if (!confirm("Delete " + products[index].name + "?")) return
  const next = [...products]
  next.splice(index, 1)
  store(next)
}

// نعرض النتائج المطابقة ونحتفظ برقم كل منتج في القائمة الأصلية
function render() {
  list.replaceChildren()
  const word = search.value.trim().toLowerCase()
  products.forEach((item, index) => {
    if (!item.name.toLowerCase().includes(word)) return
    if (filter.value !== "All" && item.category !== filter.value) return

    const row = document.createElement("li")
    const label = document.createElement("span")
    label.textContent = `${item.name} · ${item.category} · Qty: ${item.stock}`

    const edit = document.createElement("button")
    edit.textContent = "Edit"
    edit.onclick = () => editProduct(index)

    const remove = document.createElement("button")
    remove.textContent = "Delete"
    remove.onclick = () => deleteProduct(index)

    row.append(label, edit, remove)
    list.append(row)
  })
  if (products.length === 0) list.textContent = "No products yet."
  else if (!list.children.length) list.textContent = "No matching products."
}

form.onsubmit = (event) => {
  event.preventDefault()
  const item = {
    name: product.value.trim(),
    category: category.value,
    stock: stock.valueAsNumber
  }
  if (!valid(item)) {
    message.textContent = "Enter a name and a valid whole quantity."
    return
  }

  // عند التعديل نستثني المنتج نفسه من فحص الاسم المكرر
  for (let i = 0; i < products.length; i++) {
    if (i !== editing && products[i].name.toLowerCase() === item.name.toLowerCase()) {
      message.textContent = "That product already exists."
      return
    }
  }

  const next = [...products]
  if (editing === null) next.push(item)
  else next[editing] = item
  store(next)
}

cancel.onclick = () => {
  resetForm()
  message.textContent = ""
}
search.oninput = render
filter.onchange = render
window.addEventListener("load", loadProducts)
