const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');
const User = require('../models/User');

// Common dashboard for any authenticated user
router.get('/dashboard', authMiddleware, (req, res) => {
  res.json({
    message: `Welcome, ${req.user.name}! This is your ${req.user.role} dashboard.`,
  });
});

// Admin-only: Access admin panel
router.get('/admin-only', authMiddleware, roleMiddleware('admin'), (req, res) => {
  res.json({
    message: `Hello Admin ${req.user.name}, welcome to the admin panel.`,
  });
});

// Authenticated: Get current user info
router.get('/user-info', authMiddleware, (req, res) => {
  res.json({ user: req.user });
});

// Admin-only: Get list of all users (excluding passwords)
router.get('/users', authMiddleware, roleMiddleware('admin'), async (req, res) => {
  try {
    const users = await User.find({}, 'name email role');
    res.json({ users });
  } catch (err) {
    console.error('Error fetching users:', err);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Student-only: View list of all students
router.get('/students', authMiddleware, roleMiddleware('student'), async (req, res) => {
  try {
    const students = await User.find({ role: 'student' }).select('-password');
    res.json({ students });
  } catch (err) {
    console.error('Error fetching students:', err);
    res.status(500).json({ message: 'Failed to fetch students' });
  }
});

// Admin-only: Delete a user by ID
router.delete('/users/:id', authMiddleware, roleMiddleware('admin'), async (req, res) => {
  try {
    const deleted = await User.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'User not found' });
    res.json({ message: 'User deleted successfully' });
  } catch (err) {
    console.error('Error deleting user:', err);
    res.status(500).json({ message: 'Error deleting user' });
  }
});

// Admin-only: Update user role
router.put('/users/:id/role', authMiddleware, roleMiddleware('admin'), async (req, res) => {
  const { newRole } = req.body;

  if (!['admin', 'student'].includes(newRole)) {
    return res.status(400).json({ message: 'Invalid role' });
  }

  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { role: newRole },
      { new: true }
    );
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ message: 'Role updated successfully', user });
  } catch (err) {
    console.error('Error updating role:', err);
    res.status(500).json({ message: 'Error updating role' });
  }
});

module.exports = router;
