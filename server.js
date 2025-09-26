const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// ✅ MongoDB Connection
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('✅ MongoDB connected successfully'))
.catch(err => console.error('❌ MongoDB connection error:', err));

// ✅ Serve uploaded PDFs statically
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// ✅ API Routes
const authRoutes = require('./routes/auth');
const protectedRoutes = require('./routes/protectedRoute');
const papersRoutes = require('./routes/papersRoute');

app.use('/api/auth', authRoutes);
app.use('/api/protected', protectedRoutes);
app.use('/api/papers', papersRoutes);

// ✅ Serve frontend static files (HTML, CSS, JS)
const clientPath = path.join(__dirname, '../client');
app.use(express.static(clientPath));

const studentRoutes = require('./routes/studentsRoute');
app.use('/api/students', studentRoutes);

const adminAuthRoute = require("./routes/adminAuthRoute");
app.use("/api/admin", adminAuthRoute);
console.log("✅ adminAuthRoute loaded");

const adminRoute = require("./routes/adminRoute");
app.use("/api/admin", adminRoute);



// ✅ Serve upload.html
app.get('/upload', (req, res) => {
  //res.sendFile(path.join(__dirname, 'client', 'upload.html'));
});

// ✅ Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});