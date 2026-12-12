
const pool = require('../config/db');

// Common function to generate report data
const generateReport = async (userId, startDate, endDate) => {

    // Get summary
    const summaryResult = await pool.query(
        `SELECT
            MAX(value) AS highest,
            MIN(value) AS lowest,
            ROUND(AVG(value)::numeric, 1) AS average,
            COUNT(*) AS count
         FROM glucose_readings
         WHERE user_id = $1
         AND reading_date >= $2
         AND reading_date <= $3`,
        [userId, startDate, endDate]
    );

    // Get individual readings
    const readingsResult = await pool.query(
        `SELECT id, reading_date, time_slot, value
         FROM glucose_readings
         WHERE user_id = $1
         AND reading_date >= $2
         AND reading_date <= $3
         ORDER BY reading_date ASC, id ASC`,
        [userId, startDate, endDate]
    );

    return {
        summary: {
            highest: summaryResult.rows[0].highest,
            lowest: summaryResult.rows[0].lowest,
            average: summaryResult.rows[0].average,
            count: Number(summaryResult.rows[0].count)
        },
        readings: readingsResult.rows
    };
};


// Validate selected date
const isValidDate = (date) => {
    if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
        return false;
    }

    const parsed = new Date(`${date}T00:00:00Z`);

    return !Number.isNaN(parsed.getTime()) &&
        parsed.toISOString().slice(0, 10) === date;
};


// DAILY REPORT
const getDailyReport = async (req, res) => {
    try {
        const userId = req.user.id;
        const selectedDate = req.query.date ||
            new Date().toISOString().slice(0, 10);

        if (!isValidDate(selectedDate)) {
            return res.status(400).json({
                message: 'Please enter a valid date.'
            });
        }

        const futureDate = await pool.query(
            'SELECT $1::date > CURRENT_DATE AS is_future',
            [selectedDate]
        );

        if (futureDate.rows[0].is_future) {
            return res.status(400).json({
                message: 'Date cannot be in the future.'
            });
        }

        const report = await generateReport(
            userId,
            selectedDate,
            selectedDate
        );

        return res.status(200).json({
            reportType: 'Daily Report',
            date: selectedDate,
            ...report
        });

    } catch (error) {
        console.error('Daily Report Error:', error.message);
        return res.status(500).json({
            message: 'Server error while generating daily report.'
        });
    }
};


// MONTH-TO-DATE REPORT
const getMonthToDateReport = async (req, res) => {
    try {
        const userId = req.user.id;
        const selectedDate = req.query.date ||
            new Date().toISOString().slice(0, 10);

        if (!isValidDate(selectedDate)) {
            return res.status(400).json({
                message: 'Please enter a valid date.'
            });
        }

        const futureDate = await pool.query(
            'SELECT $1::date > CURRENT_DATE AS is_future',
            [selectedDate]
        );

        if (futureDate.rows[0].is_future) {
            return res.status(400).json({
                message: 'Date cannot be in the future.'
            });
        }

        const dateResult = await pool.query(
            `SELECT
                DATE_TRUNC('month', $1::date)::date AS start_date`,
            [selectedDate]
        );

        const startDate = dateResult.rows[0].start_date;

        const report = await generateReport(
            userId,
            startDate,
            selectedDate
        );

        return res.status(200).json({
            reportType: 'Month-to-Date Report',
            startDate,
            endDate: selectedDate,
            ...report
        });

    } catch (error) {
        console.error('Month-to-Date Report Error:', error.message);
        return res.status(500).json({
            message: 'Server error while generating month-to-date report.'
        });
    }
};


// PREVIOUS MONTH REPORT
const getPreviousMonthReport = async (req, res) => {
    try {
        const userId = req.user.id;
        const selectedDate = req.query.date ||
            new Date().toISOString().slice(0, 10);

        if (!isValidDate(selectedDate)) {
            return res.status(400).json({
                message: 'Please enter a valid date.'
            });
        }

        const dateResult = await pool.query(
            `SELECT
                (DATE_TRUNC('month', $1::date) - INTERVAL '1 month')::date AS start_date,
                (DATE_TRUNC('month', $1::date) - INTERVAL '1 day')::date AS end_date`,
            [selectedDate]
        );

        const startDate = dateResult.rows[0].start_date;
        const endDate = dateResult.rows[0].end_date;

        const report = await generateReport(
            userId,
            startDate,
            endDate
        );

        return res.status(200).json({
            reportType: 'Previous Month Report',
            startDate,
            endDate,
            ...report
        });

    } catch (error) {
        console.error('Previous Month Report Error:', error.message);
        return res.status(500).json({
            message: 'Server error while generating previous month report.'
        });
    }
};


module.exports = {
    getDailyReport,
    getMonthToDateReport,
    getPreviousMonthReport
};
