const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcrypt");
const bodyParser = require("body-parser");
const jwt = require("jsonwebtoken");
require("dotenv").config(); // Load environment variables

const app = express();
const PORT = process.env.PORT || 5000;
const SECRET_KEY = process.env.SECRET_KEY || "your_secret_key"; // Use .env for security

// Middleware
app.use(cors());
app.use(express.json());
app.use(bodyParser.json());

// Connect to MongoDB (Updated)
mongoose
  .connect(process.env.MONGO_URI || "mongodb://localhost:27017/resumeBuilder")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// User Schema
const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true, required: true },
  password: { type: String, required: true },
});

const User = mongoose.model("User", userSchema);

// Resume Schema
const resumeSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  name: String,
  email: String,
  phone: String,
  address: String,
  objective: String,
  ssc: String,
  hsc: String,
  skills: String,
  experience: String,
  hobbies: String,
  template: String,
  createdAt: { type: Date, default: Date.now },
});

const Resume = mongoose.model("Resume", resumeSchema);

// JWT Authentication Middleware
const authenticateToken = (req, res, next) => {
  const token = req.header("Authorization");
  if (!token) return res.status(401).json({ message: "Access Denied" });

  try {
    const verified = jwt.verify(token.split(" ")[1], SECRET_KEY);
    req.user = verified;
    next();
  } catch (err) {
    res.status(403).json({ message: "Invalid Token" });
  }
};

// Signup Route
app.post("/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: "Email already registered" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({ name, email, password: hashedPassword });

    await newUser.save();
    res.status(201).json({ message: "User registered successfully" });
  } catch (error) {
    console.error("Signup error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// Login Route
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid email or password" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid email or password" });

    const token = jwt.sign({ userId: user._id }, SECRET_KEY, { expiresIn: "1h" });
    res.status(200).json({ message: "Login successful", token, userId: user._id });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// Save Resume Route
app.post("/save-resume", authenticateToken, async (req, res) => {
  try {
    const { name, email, phone, address, objective, ssc, hsc, skills, experience, hobbies, template } = req.body;

    // Validate Required Fields
    if (!name || !email || !phone || !template) {
        return res.status(400).json({ message: "Missing required fields!" });
    }

    const newResume = new Resume({ 
        userId: req.user.userId, 
        name, email, phone, address, objective, ssc, hsc, skills, experience, hobbies, template 
    });

    await newResume.save();
    res.status(201).json({ message: "Resume saved successfully" });
  } catch (error) {
    console.error("Resume save error:", error);
    res.status(500).json({ message: "Server error" });
  }
});


// Fetch User Resumes
app.get("/get-resumes", authenticateToken, async (req, res) => {
  try {
    const resumes = await Resume.find({ userId: req.user.userId });
    res.json(resumes);
  } catch (error) {
    console.error("Fetch resume error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// Delete Resume
app.delete("/delete-resume/:id", authenticateToken, async (req, res) => {
  try {
    const deletedResume = await Resume.findByIdAndDelete(req.params.id);
    if (!deletedResume) return res.status(404).json({ message: "Resume not found" });
    res.json({ message: "Resume deleted successfully" });
  } catch (error) {
    console.error("Delete resume error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});
