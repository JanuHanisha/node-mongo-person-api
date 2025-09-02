import "dotenv/config"
import mongoose from "mongoose"
import { Person } from "../models/Person.js"

const uri = process.env.MONGODB_URI
if (!uri) {
  console.error("Missing MONGODB_URI in environment. Please set it in .env")
  process.exit(1)
}

async function run() {
  await mongoose.connect(uri, { autoIndex: true })
  console.log("[seed] connected")

  await Person.deleteMany({})
  console.log("[seed] cleared persons")

  await Person.insertMany([
    { name: "Alice Johnson", age: 28, gender: "Female", mobileNumber: "+1 202 555 0101" },
    { name: "Bob Smith", age: 35, gender: "Male", mobileNumber: "+1 202 555 0168" },
    { name: "Charlie Lee", age: 42, gender: "Other", mobileNumber: "+44 20 7946 0958" },
  ])
  console.log("[seed] inserted sample people")

  await mongoose.disconnect()
  console.log("[seed] done")
}

run().catch((e) => {
  console.error("[seed] error:", e)
  process.exit(1)
})
