// enquiry route
// handles the registration form submission from the workshop page

const express = require("express");
const router = express.Router();
const Enquiry = require("../models/Enquiry");

// POST /api/enquiry
// accepts name, email, phone from the frontend form
// validates them and saves to MongoDB
router.post("/", async (req, res) => {
  try {
    const { name, email, phone } = req.body;

    // check all required fields are present before doing anything else
    if (!name || !email || !phone) {
      return res.status(400).json({
        success: false,
        message: "Please provide name, email, and phone number",
      });
    }

    // trim values so we don't accidentally save spaces as data
    const trimmedName = name.trim();
    const trimmedEmail = email.trim().toLowerCase();
    const trimmedPhone = phone.trim();

    // basic length check on name
    if (trimmedName.length < 2) {
      return res.status(400).json({
        success: false,
        message: "Name must be at least 2 characters long",
      });
    }

    // validate email format on the server side too, not just in frontend
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address",
      });
    }

    // indian mobile number validation, must start with 6, 7, 8 or 9
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(trimmedPhone)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid 10 digit phone number",
      });
    }

    // create and save the enquiry document
    const enquiry = await Enquiry.create({
      name: trimmedName,
      email: trimmedEmail,
      phone: trimmedPhone,
    });

    return res.status(201).json({
      success: true,
      message: "Enquiry submitted successfully! We will contact you soon.",
      data: {
        id: enquiry._id,
        name: enquiry.name,
        email: enquiry.email,
      },
    });
  } catch (error) {
    // mongoose validation errors come through as a special type
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({
        success: false,
        message: messages.join(". "),
      });
    }

    console.error("Enquiry save error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Server error. Please try again in a moment.",
    });
  }
});

module.exports = router;
