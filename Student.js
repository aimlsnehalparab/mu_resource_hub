const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  name: String,
  email: String,
  // Add more fields if needed, like branch, year, etc.
});

module.exports = mongoose.model('Student', studentSchema);
