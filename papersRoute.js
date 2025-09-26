const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const Paper = require('../models/Paper');
const verifyToken = require('../middleware/verifyToken'); // Adjust the path if needed

const router = express.Router();

// Ensure uploads folder exists
const uploadDir = path.join(__dirname, '../uploads/papers');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Configure multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const sanitizedFilename = file.originalname.replace(/\s+/g, '-');
    cb(null, `${Date.now()}-${sanitizedFilename}`);
  }
});

const fileFilter = (req, file, cb) => {
  file.mimetype === 'application/pdf'
    ? cb(null, true)
    : cb(new Error('Only PDF files are allowed'), false);
};

const upload = multer({ storage, fileFilter });

/**
 * @route   POST /api/papers/upload
 * @desc    Upload a new paper
 */
router.post('/upload', verifyToken, upload.single('pdf'), async (req, res) => {
  try {
    const { title, subject, semester, year } = req.body;

    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded. Only PDFs allowed.' });
    }

    if (!title || !subject || !semester || !year) {
      return res.status(400).json({ message: 'All fields (title, subject, semester, year) are required.' });
    }

    const newPaper = new Paper({
      title,
      subject,
      semester,
      year,
      uploadedBy: req.user.id, // 👈 now this will work
      filePath: req.file.path.replace(/\\/g, '/').replace(/^.*?uploads\//, 'uploads/')
    });

    await newPaper.save();
    res.status(201).json({ message: 'Paper uploaded successfully', paper: newPaper });

  } catch (err) {
    console.error('Upload error:', err.message);
    res.status(500).json({ message: 'Error uploading paper' });
  }
});

/**
 * @route   GET /api/papers
 * @desc    Get all papers with optional filters
 */
router.get('/', async (req, res) => {
  try {
    const { semester, subject, year } = req.query;

    const filter = {};
    if (semester) filter.semester = parseInt(semester);
    if (subject) filter.subject = subject;
    if (year) filter.year = parseInt(year);

    const papers = await Paper.find(filter).sort({ uploadedAt: -1 });
    res.status(200).json(papers);

  } catch (err) {
    console.error('Error fetching papers:', err.message);
    res.status(500).json({ message: 'Error fetching papers' });
  }
});

// Get papers uploaded by the logged-in student
//router.get('/my-uploads', verifyToken, async (req, res) => {
  //try {
    //const papers = await Paper.find({ uploadedBy: req.user.id });
    //res.status(200).json(papers);
  //} catch (err) {
    //res.status(500).json({ message: 'Error fetching uploaded papers' });
  //}
//});

/**
 * @route   GET /api/papers/my-uploads
 * @desc    Get papers uploaded by the logged-in student
 */
router.get('/my-uploads', verifyToken, async (req, res) => {
  try {
    const userId = req.user.id;
    const myPapers = await Paper.find({ uploadedBy: userId }).sort({ uploadedAt: -1 });

    res.status(200).json(myPapers);
  } catch (err) {
    console.error('Error fetching my uploads:', err.message);
    res.status(500).json({ message: 'Error fetching your uploaded papers' });
  }
});
//router.get('/my-uploads', authenticateUser, async (req, res) => {
//  try {
  //  const myPapers = await Paper.find({ uploadedBy: req.user.id });
    //res.json(myPapers);
  //} catch (err) {
    //res.status(500).json({ message: 'Server error' });
  //}
//});



module.exports = router;
