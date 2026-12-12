
const express = require('express');
const router = express.Router();

const authenticateUser = require('../middleware/authMiddleware');

const {
    getDailyReport,
    getMonthToDateReport,
    getPreviousMonthReport
} = require('../controllers/reportController');

// Daily report
router.get('/daily', authenticateUser, getDailyReport);

// Month-to-date report
router.get('/month-to-date', authenticateUser, getMonthToDateReport);

// Previous month report
router.get('/previous-month', authenticateUser, getPreviousMonthReport);

module.exports = router;
