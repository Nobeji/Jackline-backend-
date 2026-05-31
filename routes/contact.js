const express = require("express");
const fs = require("fs");
const path = require("path");
const router = express.Router();

const DATA_FILE = path.join(__dirname, "..", "data", "contacts.json");

router.post("/", (req, res) => {
  const { name, email, message } = req.body;

  const errors = [];

  if (!name || typeof name !== "string" || name.trim().length === 0) {
    errors.push("Name is required");
  }

  if (!email || typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.push("A valid email is required");
  }

  if (!message || typeof message !== "string" || message.trim().length === 0) {
    errors.push("Message is required");
  }

  if (errors.length > 0) {
    return res.status(400).json({ success: false, errors });
  }

  const entry = {
    name: name.trim(),
    email: email.trim(),
    message: message.trim(),
    receivedAt: new Date().toISOString(),
  };

  let entries = [];
  try {
    if (fs.existsSync(DATA_FILE)) {
      const raw = fs.readFileSync(DATA_FILE, "utf-8");
      entries = JSON.parse(raw);
    }
  } catch {
    // start fresh if file is corrupted
  }

  entries.push(entry);

  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(entries, null, 2), "utf-8");
  } catch (err) {
    console.error("Failed to save contact:", err);
    return res.status(500).json({ success: false, message: "Internal server error" });
  }

  console.log("New contact submission:", entry);

  res.status(201).json({ success: true, message: "Message received successfully!" });
});

module.exports = router;
