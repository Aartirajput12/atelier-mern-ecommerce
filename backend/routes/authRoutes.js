const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const router = express.Router();

router.post("/signup", async (req, res) => {
  try {
    const { name, age, mobile, password, cpass } = req.body || {};
    const cleanName = String(name || "").trim();
    const cleanMobile = String(mobile || "").trim();
    const numericAge = Number(age);

    if (!cleanName || age === undefined || !cleanMobile || !password || !cpass) {
      return res.status(400).json({ message: "All fields are required." });
    }
    if (cleanName.length < 2 || cleanName.length > 60) {
      return res.status(400).json({ message: "Name must be 2 to 60 characters." });
    }
    if (!Number.isInteger(numericAge) || numericAge < 18) {
      return res.status(400).json({ message: "Age must be 18 or greater." });
    }
    if (!/^[0-9]{10}$/.test(cleanMobile)) {
      return res.status(400).json({ message: "Mobile number must contain exactly 10 digits." });
    }
    if (String(password).length < 8) {
      return res.status(400).json({ message: "Password must be at least 8 characters." });
    }
    if (password !== cpass) {
      return res.status(400).json({ message: "Passwords do not match." });
    }

    const existingUser = await User.findOne({ mobile: cleanMobile });
    if (existingUser) {
      return res.status(409).json({ message: "This mobile number is already registered. Please log in." });
    }

    const hashedPassword = await bcrypt.hash(password, 12);
    await User.create({
      name: cleanName,
      age: numericAge,
      mobile: cleanMobile,
      password: hashedPassword
    });

    return res.status(201).json({ message: "Account created successfully. Please log in." });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: "This mobile number is already registered. Please log in." });
    }
    console.error("Signup error:", error.message);
    return res.status(500).json({ message: "Signup failed. Please try again." });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { mobile, password } = req.body || {};
    const cleanMobile = String(mobile || "").trim();

    if (!/^[0-9]{10}$/.test(cleanMobile) || !password) {
      return res.status(400).json({ message: "Enter your registered mobile number and password." });
    }
    if (!process.env.JWT_SECRET) {
      return res.status(500).json({ message: "Server authentication is not configured. Set JWT_SECRET in backend/.env." });
    }

    const user = await User.findOne({ mobile: cleanMobile }).select("+password");
    if (!user) {
      return res.status(401).json({ message: "Invalid mobile number or password." });
    }

    const passwordMatches = await bcrypt.compare(password, user.password);
    if (!passwordMatches) {
      return res.status(401).json({ message: "Invalid mobile number or password." });
    }

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: "1d" });

    return res.status(200).json({
      message: "Login successful.",
      token,
      user: {
        id: user._id,
        name: user.name,
        age: user.age,
        mobile: user.mobile,
        role: user.role
      }
    });
  } catch (error) {
    console.error("Login error:", error.message);
    return res.status(500).json({ message: "Login failed. Please try again." });
  }
});

module.exports = router;
