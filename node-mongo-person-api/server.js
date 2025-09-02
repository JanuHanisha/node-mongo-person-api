import "dotenv/config"
import express from "express"
import methodOverride from "method-override"
import morgan from "morgan"
import path from "path"
import { fileURLToPath } from "url"
import "./src/db.js"
import personRouter from "./routes/personRoutes.js"
import createError from "http-errors"
import "express-async-errors"

const app = express()

// Paths
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// View engine
app.set("view engine", "ejs")
app.set("views", path.join(__dirname, "views"))

// Static assets
app.use("/public", express.static(path.join(__dirname, "public")))

// Middleware
app.use(morgan("dev"))
app.use(express.urlencoded({ extended: true }))
app.use(express.json())
app.use(methodOverride("_method"))

// Home redirect
app.get("/", (req, res) => res.redirect("/person"))

// Routes
app.use("/person", personRouter)

// 404 handler
app.use((req, res, next) => {
  next(createError(404, "Not Found"))
})

// Error handler
app.use((err, req, res, next) => {
  const status = err.status || 500
  const message = err.message || "Server Error"
  if (req.accepts("html")) {
    return res.status(status).render("error", { title: `${status} ${message}`, status, message })
  }
  res.status(status).json({ error: message })
})

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
  console.log(`[server] listening on http://localhost:${PORT}`)
})
