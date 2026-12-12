
const express = require('express');
const router = express.Router();

const authenticateUser = require('../middleware/authMiddleware');

const {
    addReading,
    getAllReadings,
    getReadingById,
    updateReading,
    deleteReading
} = require('../controllers/readingController');

// Add reading
router.post('/', authenticateUser, addReading);

// Get all readings
router.get('/', authenticateUser, getAllReadings);

// Get reading by ID
router.get('/:id', authenticateUser, getReadingById);

// Update reading
router.put('/:id', authenticateUser, updateReading);

// Delete reading
router.delete('/:id', authenticateUser, deleteReading);

module.exports = router;
