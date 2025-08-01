const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");

// Express app
const app = express();
app.use(cors());
app.use(bodyParser.json());

// MongoDB connection (replace with your own Mongo URI)
mongoose.connect("mongodb://127.0.0.1:27017/event-planner", {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log("✅ MongoDB Connected"))
.catch((err) => console.error("❌ MongoDB Error:", err));

// Schema
const EventSchema = new mongoose.Schema({
  organizer: String,
  email: String,
  phone: String,
  type: String,
  access: String
});

const Event = mongoose.model("Event", EventSchema);

// Routes
app.post("/api/submit", async (req, res) => {
  try {
    const event = new Event(req.body);
    await event.save();
    res.status(201).send({ message: "Event saved!" });
  } catch (err) {
    res.status(500).send({ error: "Failed to save event" });
  }
});

app.get("/api/events", async (req, res) => {
  const events = await Event.find();
  res.send(events);
});

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));
const bcrypt = require("bcryptjs");

const UserSchema = new mongoose.Schema({
  email: String,
  password: String,
  role: { type: String, default: "user" } // or "admin"
});
const User = mongoose.model("User", UserSchema);

// Signup route
app.post("/api/signup", async (req, res) => {
  const { email, password } = req.body;
  const existing = await User.findOne({ email });
  if (existing) return res.status(400).json({ success: false, message: "User already exists" });

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = new User({ email, password: hashedPassword });
  await user.save();
  res.json({ success: true });
});

