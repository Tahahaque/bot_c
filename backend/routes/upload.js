const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { parseCSVFile } = require('../utils/csvParser');
const { sendAssessmentEmail } = require('../utils/emailService');

const router = express.Router();

// Create uploads directory if it doesn't exist
const uploadsDir = path.join(__dirname, '../uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Configure multer for file upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    if (path.extname(file.originalname).toLowerCase() !== '.csv') {
      return cb(new Error('Only CSV files are allowed'));
    }
    cb(null, true);
  },
});

// Upload and send emails
router.post('/send-emails', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const employees = await parseCSVFile(req.file.path);

    if (employees.length === 0) {
      return res.status(400).json({
        error: 'No valid employee records found. CSV must have "name" and "email" columns.',
      });
    }

    // Send emails to all employees
    const emailResults = await Promise.all(
      employees.map((emp) => sendAssessmentEmail(emp.email, emp.name))
    );

    // Count successes and failures
    const successCount = emailResults.filter((result) => result.success).length;
    const failureCount = emailResults.filter((result) => !result.success).length;

    // Clean up the uploaded file
    fs.unlinkSync(req.file.path);

    res.json({
      success: true,
      message: `Emails sent successfully to ${successCount} employees. ${failureCount} failed.`,
      total: employees.length,
      successCount,
      failureCount,
      details: emailResults,
    });
  } catch (error) {
    // Clean up the uploaded file in case of error
    if (req.file) {
      fs.unlinkSync(req.file.path);
    }

    console.error('Error processing file:', error);
    res.status(500).json({ error: error.message || 'Failed to process file' });
  }
});

module.exports = router;
