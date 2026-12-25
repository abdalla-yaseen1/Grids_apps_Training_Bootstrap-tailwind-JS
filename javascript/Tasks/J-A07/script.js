// Before the fix: response.json() was not awaited and #names did not exist.
const list = document.querySelector("#list")
const message = document.querySelector("#message")
const load = document.querySelector("#load")
load.onclick = async () => {
  load.disabled = true
  list.replaceChildren()
  message.textContent = "Loading..."
  try {
    const response = await fetch("/api/farmers")
    if (!response.ok) throw new Error("HTTP " + response.status)
    const rows = await response.json()
    for (const farmer of rows) {
      const row = document.createElement("li")
      row.textContent = farmer.name
      list.append(row)
    }
    message.textContent = rows.length ? "" : "No farmers."
  } catch {
    message.textContent = "Cannot load farmers. Check the local server."
  } finally {
    load.disabled = false
  }
}
