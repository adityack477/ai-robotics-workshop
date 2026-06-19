// enquiry model
// stores the registration form data from the workshop landing page
// keeping the schema simple with just the 3 fields we collect

const mongoose = require("mongoose");

const enquirySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      minlength: [2, "Name must be at least 2 characters"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Please enter a valid email"],
    },
    phone: {
      type: String,
      required: [true, "Phone is required"],
      trim: true,
      match: [/^[6-9]\d{9}$/, "Please enter a valid 10 digit phone number"],
    },
    workshop: {
      type: String,
      default: "AI & Robotics Summer Workshop",
    },
  },
  {
    // automatically adds createdAt and updatedAt timestamps
    timestamps: true,
  }
);

const Enquiry = mongoose.model("Enquiry", enquirySchema);

module.exports = Enquiry;
