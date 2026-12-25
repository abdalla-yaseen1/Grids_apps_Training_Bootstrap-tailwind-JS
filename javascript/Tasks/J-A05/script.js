const form = document.querySelector("#form")
const farmer = document.querySelector("#farmer")
const save = document.querySelector("#save")
const cancel = document.querySelector("#cancel")
const message = document.querySelector("#message")
const list = document.querySelector("#list")
let editing = null

async function request(method, id, name) {
  const url = "/api/farmers" + (id === null ? "" : "/" + id)
  const options = { method }
  if (name) {
    options.headers = { "Content-Type": "application/json" }
    options.body = JSON.stringify({ name })
  }
  const response = await fetch(url, options)
  if (!response.ok) throw new Error("HTTP " + response.status)
  return response.json()
}
function reset() {
  editing = null
  farmer.value = ""
  save.textContent = "Add"
  cancel.hidden = true
}
function render(items) {
  list.replaceChildren()
  for (const item of items) {
    const row = document.createElement("li")
    const edit = document.createElement("button")
    edit.textContent = "Edit"
    edit.onclick = () => {
      editing = item.id
      farmer.value = item.name
      save.textContent = "Save"
      cancel.hidden = false
    }
    const remove = document.createElement("button")
    remove.textContent = "Delete"
    remove.onclick = () => update("DELETE", item.id)
    row.append(item.name, edit, remove)
    list.append(row)
  }
  message.textContent = items.length ? "" : "No farmers."
}
async function update(method, id, name) {
  save.disabled = true
  message.textContent = "Loading..."
  try {
    if (method !== "GET") await request(method, id, name)
    const items = await request("GET", null)
    reset()
    render(items)
  } catch {
    message.textContent = "Request failed. Check the local server."
  } finally {
    save.disabled = false
  }
}
cancel.onclick = reset
form.onsubmit = (event) => {
  event.preventDefault()
  const name = farmer.value.trim()
  if (!name) {
    message.textContent = "Enter a name."
    return
  }
  update(editing === null ? "POST" : "PUT", editing, name)
}
update("GET", null)
