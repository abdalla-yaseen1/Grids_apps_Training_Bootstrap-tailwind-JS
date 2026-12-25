const form = document.querySelector("#form")
const city = document.querySelector("#city")
const message = document.querySelector("#message")

async function getData(url) {
  const response = await fetch(url)
  if (!response.ok) throw new Error("HTTP " + response.status)
  return response.json()
}

form.onsubmit = async (event) => {
  event.preventDefault()
  const name = city.value.trim()
  if (!name) {
    message.textContent = "Enter a city."
    return
  }
  const button = form.querySelector("button")
  button.disabled = true
  message.textContent = "Loading..."
  try {
    const cities = await getData(
      "https://geocoding-api.open-meteo.com/v1/search?count=1&name=" + encodeURIComponent(name),
    )
    if (!cities.results || !cities.results.length) {
      message.textContent = "City not found."
      return
    }
    const place = cities.results[0]
    const weather = await getData(
      "https://api.open-meteo.com/v1/forecast?latitude=" +
        place.latitude +
        "&longitude=" +
        place.longitude +
        "&current=temperature_2m",
    )
    message.textContent = place.name + " · " + weather.current.temperature_2m + " °C"
  } catch {
    message.textContent = "Weather unavailable. Check your connection and try again."
  } finally {
    button.disabled = false
  }
}
