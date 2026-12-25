// Run with node server.js. The training data resets at restart.
const http = require("node:http")
const fs = require("node:fs")
const path = require("node:path")
const countries = [
  { name: "Palestine", region: "Asia" },
  { name: "Jordan", region: "Asia" },
  { name: "Italy", region: "Europe" },
  { name: "Spain", region: "Europe" },
  { name: "Tunisia", region: "Africa" },
  { name: "Morocco", region: "Africa" },
]
const products = [
  { name: "Olive oil", price: 12, category: "Oil", description: "One litre bottle" },
  { name: "Tin", price: 4, category: "Packaging", description: "Five litre container" },
  { name: "Filter", price: 6, category: "Supplies", description: "For the olive press" },
]
let farmers = [
  { id: 1, name: "Ahmad" },
  { id: 2, name: "Sara" },
]
let nextId = 3

http
  .createServer(async (req, res) => {
    const url = req.url
    const method = req.method
    function send(data, status = 200) {
      res.writeHead(status, { "Content-Type": "application/json" })
      res.end(JSON.stringify(data))
    }
    if (url === "/api/countries") return send(countries)
    if (url === "/api/products") return send(products)
    if (/^\/api\/farmers(\/\d+)?$/.test(url)) {
      const id = Number(url.split("/")[3])
      const farmer = farmers.find((item) => item.id === id)
      if (method === "GET") return send(farmers)
      if (method === "DELETE" && farmer) {
        farmers = farmers.filter((item) => item.id !== id)
        return send({ deleted: true })
      }
      if (method === "POST" || method === "PUT") {
        try {
          let body = ""
          for await (const chunk of req) {
            body += chunk
            if (body.length > 2000) return send("Too long", 413)
          }
          const name = JSON.parse(body).name.trim()
          if (!name || name.length > 60) return send("Invalid name", 400)
          if (method === "POST") {
            const item = { id: nextId++, name }
            farmers.push(item)
            return send(item, 201)
          }
          if (!farmer) return send("Unknown farmer", 404)
          farmer.name = name
          return send(farmer)
        } catch {
          return send("Invalid request", 400)
        }
      }
      return send("Unknown request", 404)
    }
    if (url === "/") {
      res.setHeader("Content-Type", "text/html; charset=utf-8")
      res.end(
        "<h1>Advanced exercises</h1>" +
          [1, 2, 3, 4, 5, 6, 7]
            .map((n) => '<p><a href="/J-A0' + n + '/index.html">J-A0' + n + "</a></p>")
            .join(""),
      )
      return
    }
    if (/^\/J-A0[1-7]\/(index\.html|style\.css|script\.js|data\.js|utils\.js|ui\.js)$/.test(url)) {
      fs.readFile(path.join(__dirname, url), (error, data) => {
        if (error) return send("Missing file", 404)
        const types = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript" }
        res.setHeader("Content-Type", types[path.extname(url)] + "; charset=utf-8")
        res.end(data)
      })
      return
    }
    res.writeHead(url === "/favicon.ico" ? 204 : 404)
    res.end()
  })
  .listen(3050, "127.0.0.1", () => console.log("Open http://127.0.0.1:3050"))
