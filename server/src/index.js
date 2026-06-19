// entry point for the express backend
// connects to mongodb and starts the server

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const enquiryRoute = require("./routes/enquiry");

const app = express();
const PORT = process.env.PORT || 5000;

// allow the react frontend to call the api, in production
// replace * with the actual frontend url for better security
app.use(
  cors({
    origin: process.env.CLIENT_URL || "*",
    methods: ["GET", "POST"],
  })
);

app.use(express.json());

// health check endpoint, useful for verifying the server is up
app.get("/", (req, res) => {
  res.json({ message: "Kidrove Workshop API is running" });
});

// workshop enquiry / registration endpoint
app.use("/api/enquiry", enquiryRoute);

// 404 handler for any routes that do not exist
app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

// connect to mongodb first, then start the server
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection failed:", err.message);
    process.exit(1);
  });
