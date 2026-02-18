const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fileController = require('../controllers/fileController');

// Configure multer for file uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
    }
});

const upload = multer({
    storage: storage,
    limits: {
        fileSize: 10 * 1024 * 1024 // 10MB
    },
    fileFilter: (req, file, cb) => {
        const allowedTypes = ['text/csv', 'application/json', 'text/plain'];
        if (allowedTypes.includes(file.mimetype)) {
            cb(null, true);
        } else {
            cb(new Error('Invalid file type. Only CSV, JSON, and TXT files are allowed.'));
        }
    }
});

// File routes
router.post('/upload', upload.single('file'), fileController.uploadAndProcess.bind(fileController));
router.get('/jobs', fileController.getAllJobs.bind(fileController));
router.get('/jobs/:jobId', fileController.getJobStatus.bind(fileController));
router.delete('/jobs/completed', fileController.clearCompletedJobs.bind(fileController));

module.exports = router;
