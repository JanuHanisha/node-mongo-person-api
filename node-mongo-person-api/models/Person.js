import mongoose from "mongoose"

const GENDERS = ["Male", "Female", "Other"]

const personSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      minlength: [2, "Name must be at least 2 characters"],
      maxlength: [100, "Name must be at most 100 characters"],
      trim: true,
    },
    age: {
      type: Number,
      required: [true, "Age is required"],
      min: [0, "Age must be >= 0"],
      max: [130, "Age must be <= 130"],
    },
    gender: {
      type: String,
      enum: {
        values: GENDERS,
        message: "Gender must be Male, Female, or Other",
      },
      required: [true, "Gender is required"],
    },
    mobileNumber: {
      type: String,
      required: [true, "Mobile number is required"],
      trim: true,
      validate: {
        validator: (v) => {
          // allow +, spaces, dashes, digits; length 10-20 non-space chars
          const digits = (v || "").replace(/[^\d]/g, "")
          return digits.length >= 10 && digits.length <= 15
        },
        message: "Mobile number must contain 10–15 digits",
      },
    },
  },
  { timestamps: true },
)

export const Person = mongoose.model("Person", personSchema)
export const GENDER_OPTIONS = GENDERS
