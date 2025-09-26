// const express = require("express");
// const router = express.Router();
// const Admin = require("../models/Admin");
// const bcrypt = require("bcryptjs");
// const jwt = require("jsonwebtoken");

// router.get("/test", (req, res) => {
//   res.send("Admin route working");
// });

// router.post("/login", async (req, res) => {
//   console.log("POST /api/admin/login called"); // ← Add it here

//   const { email, password } = req.body;

//   try {
//     const admin = await Admin.findOne({ email });
//     if (!admin) return res.status(401).json({ message: "Invalid credentials" });

//     const isMatch = await bcrypt.compare(password, admin.password);
//     if (!isMatch) return res.status(401).json({ message: "Invalid credentials" });

//     const token = jwt.sign({ id: admin._id }, process.env.JWT_SECRET, { expiresIn: "1d" });
//     res.json({ token });
//   } catch (err) {
//     console.error("Login error:", err);
//     res.status(500).json({ message: "Server error" });
//   }
// });
// module.exports = router;
// server/routes/adminAuthRoute.js

const express = require("express");
const router = express.Router();
const Admin = require("../models/Admin");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// ✅ Test route
router.get('/test', (req, res) => {
  console.log("🧪 /api/admin/test route hit");
  res.send('Admin route is working');
});

console.log("✅ adminAuthRoute file loaded");

router.post("/login", async (req, res) => {
 

  const { email, password } = req.body;
   console.log("Admin login attempt:", email);

  try {
    const admin = await Admin.findOne({ email });
    if (!admin) {
      console.log("Admin not found"); // This will help you debug
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      console.log("Incorrect password"); // Another helpful debug log
      return res.status(401).json({ message: "Invalid credentials" });
    }
    const token = jwt.sign({ id: admin._id }, process.env.JWT_SECRET, { expiresIn: "1d" });
    res.json({ token });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
