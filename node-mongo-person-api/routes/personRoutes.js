import express from "express"
import { Person, GENDER_OPTIONS } from "../models/Person.js"
import mongoose from "mongoose"

const router = express.Router()

function isValidObjectId(id) {
  return mongoose.Types.ObjectId.isValid(id)
}

// GET /person - list all
router.get("/", async (req, res) => {
  const people = await Person.find().sort({ createdAt: -1 })
  res.render("person/index", { title: "People", people })
})

// POST /person
// Spec says: Displays a form to create a single person
// Behavior: If form data is provided -> create; else -> show create form
router.post("/", async (req, res, next) => {
  const { name, age, gender, mobileNumber, _action } = req.body || {}

  // If no action or required fields missing, show form
  const missing = !name || !age || !gender || !mobileNumber || _action === "show-form"

  if (missing) {
    return res.render("person/new", {
      title: "Add Person",
      person: {},
      genders: GENDER_OPTIONS,
      errors: [],
    })
  }

  try {
    const person = await Person.create({ name, age, gender, mobileNumber })
    res.redirect("/person")
  } catch (err) {
    const errors = extractErrors(err)
    res.status(400).render("person/new", {
      title: "Add Person",
      person: { name, age, gender, mobileNumber },
      genders: GENDER_OPTIONS,
      errors,
    })
  }
})

// GET /person/new - show create form (browser-friendly)
router.get("/new", (req, res) => {
  res.render("person/new", {
    title: "Add Person",
    person: {},
    genders: GENDER_OPTIONS,
    errors: [],
  })
})

// PUT /person/:id
// Spec: Displays a form through which a person can be edited and updated
// Behavior: If no proper body -> render edit form; else -> update and redirect
router.put("/:id", async (req, res) => {
  const { id } = req.params
  if (!isValidObjectId(id)) {
    return res.status(400).render("error", { title: "Invalid ID", status: 400, message: "Invalid person id" })
  }

  const { name, age, gender, mobileNumber, _action } = req.body || {}
  const showForm = _action === "show-form" || (!name && !age && !gender && !mobileNumber)

  const person = await Person.findById(id)
  if (!person) {
    return res.status(404).render("error", { title: "Not Found", status: 404, message: "Person not found" })
  }

  if (showForm) {
    return res.render("person/edit", {
      title: "Edit Person",
      person,
      genders: GENDER_OPTIONS,
      errors: [],
    })
  }

  try {
    person.name = name
    person.age = age
    person.gender = gender
    person.mobileNumber = mobileNumber
    await person.save()
    res.redirect("/person")
  } catch (err) {
    const errors = extractErrors(err)
    res.status(400).render("person/edit", {
      title: "Edit Person",
      person: { ...person.toObject(), name, age, gender, mobileNumber },
      genders: GENDER_OPTIONS,
      errors,
    })
  }
})

// GET /person/:id/edit - show edit form
router.get("/:id/edit", async (req, res) => {
  const { id } = req.params
  if (!isValidObjectId(id)) {
    return res.status(400).render("error", { title: "Invalid ID", status: 400, message: "Invalid person id" })
  }
  const person = await Person.findById(id)
  if (!person) {
    return res.status(404).render("error", { title: "Not Found", status: 404, message: "Person not found" })
  }
  res.render("person/edit", {
    title: "Edit Person",
    person,
    genders: GENDER_OPTIONS,
    errors: [],
  })
})

// DELETE /person/:id
// Spec: Displays a page through which a person can be deleted
// Behavior: If no confirmation body -> render delete page; else -> delete
router.delete("/:id", async (req, res) => {
  const { id } = req.params
  if (!isValidObjectId(id)) {
    return res.status(400).render("error", { title: "Invalid ID", status: 400, message: "Invalid person id" })
  }

  const person = await Person.findById(id)
  if (!person) {
    return res.status(404).render("error", { title: "Not Found", status: 404, message: "Person not found" })
  }

  const { confirm } = req.body || {}
  if (confirm !== "yes") {
    return res.render("person/delete", {
      title: "Delete Person",
      person,
    })
  }

  await Person.findByIdAndDelete(id)
  res.redirect("/person")
})

// GET /person/:id/delete - show delete confirmation page
router.get("/:id/delete", async (req, res) => {
  const { id } = req.params
  if (!isValidObjectId(id)) {
    return res.status(400).render("error", { title: "Invalid ID", status: 400, message: "Invalid person id" })
  }
  const person = await Person.findById(id)
  if (!person) {
    return res.status(404).render("error", { title: "Not Found", status: 404, message: "Person not found" })
  }
  res.render("person/delete", {
    title: "Delete Person",
    person,
  })
})

function extractErrors(err) {
  if (err?.errors) {
    return Object.values(err.errors).map((e) => e.message)
  }
  if (err?.message) return [err.message]
  return ["Unknown error"]
}

export default router
