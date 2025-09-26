// routes/adminRoute.js
const express = require('express');
const router = express.Router();
const Student = require('../models/Student');
const Paper = require('../models/Paper');
const verifyAdminToken = require('../middleware/verifyAdminToken');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs'); // Optional if you hash admin passwords
const Admin = require('../models/Admin'); // We'll create this model below


router.get("/stats", verifyAdminToken, async (req, res) => {
  try {
    const studentCount = await Student.countDocuments();
    const paperCount = await Paper.countDocuments();

    res.json({ studentCount, paperCount });
  } catch (err) {
    console.error("Error in dashboard-stats:", err);
    res.status(500).json({ message: "Server error" });
  }
});


router.get('/students', verifyAdminToken, async (req, res) => {
  const students = await Student.find();
  res.json(students);
});

router.get('/papers', verifyAdminToken, async (req, res) => {
  const papers = await Paper.find();
  res.json(papers);
});

// Admin Login Route
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    const admin = await Admin.findOne({ email });
    if (!admin) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const token = jwt.sign(
      { id: admin._id, email: admin.email, name: admin.name, role: 'admin' },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );

    res.json({ token });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});
module.exports = router;

