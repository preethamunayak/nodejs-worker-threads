const express = require('express');
const router = express.Router();
const userRoutes = require('./userRoutes');
const fileRoutes = require('./fileRoutes');

// Health check endpoint
router.get('/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Server is running',
        timestamp: new Date().toISOString()
    });
});

// API routes
router.use('/users', userRoutes);
router.use('/files', fileRoutes);

module.exports = router;
