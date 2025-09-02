import mongoose from "mongoose"

const uri = process.env.MONGODB_URI
if (!uri) {
  console.error("Missing MONGODB_URI in environment. Please set it in .env")
  process.exit(1)
}

mongoose.set("strictQuery", true)

mongoose
  .connect(uri, { autoIndex: true })
  .then(() => console.log("[db] connected to MongoDB"))
  .catch((err) => {
    console.error("[db] connection error:", err.message)
    process.exit(1)
  })
