
const pool = require('../config/db');

const validSlots = [
    'Morning (fasting)',
    'After breakfast',
    'After lunch',
    'After dinner'
];

// ADD READING
const addReading = async (req, res) => {
    try {
        const userId = req.user.id;
        const { reading_date, time_slot, value } = req.body;

        if (!reading_date || !time_slot || value === undefined || value === null || value === '') {
            return res.status(400).json({
                message: 'Please enter all reading details.'
            });
        }

        // Validate date format and actual date
        if (!/^\d{4}-\d{2}-\d{2}$/.test(reading_date) ||
            Number.isNaN(Date.parse(reading_date))) {
            return res.status(400).json({
                message: 'Please enter a valid date.'
            });
        }

        // Check future date
        const futureDate = await pool.query(
            'SELECT $1::date > CURRENT_DATE AS is_future',
            [reading_date]
        );

        if (futureDate.rows[0].is_future) {
            return res.status(400).json({
                message: 'Date cannot be in the future.'
            });
        }

        // Validate glucose value
        if (!Number.isInteger(value) || value < 40 || value > 600) {
            return res.status(400).json({
                message: 'Value must be between 40 and 600 mg/dl.'
            });
        }

        // Validate time slot
        if (!validSlots.includes(time_slot)) {
            return res.status(400).json({
                message: 'Please select a valid time slot.'
            });
        }

        // Check duplicate slot for the same date
        const duplicate = await pool.query(
            `SELECT id FROM glucose_readings
             WHERE user_id = $1
             AND reading_date = $2
             AND time_slot = $3`,
            [userId, reading_date, time_slot]
        );

        if (duplicate.rows.length > 0) {
            return res.status(409).json({
                message: `You already have an ${time_slot} reading for this date.`
            });
        }

        // Check maximum four readings per day
        const countResult = await pool.query(
            `SELECT COUNT(*) FROM glucose_readings
             WHERE user_id = $1 AND reading_date = $2`,
            [userId, reading_date]
        );

        if (Number(countResult.rows[0].count) >= 4) {
            return res.status(400).json({
                message: 'You can add only 4 readings per day.'
            });
        }

        // Insert reading
        const result = await pool.query(
            `INSERT INTO glucose_readings
             (user_id, reading_date, time_slot, value)
             VALUES ($1, $2, $3, $4)
             RETURNING id, reading_date, time_slot, value`,
            [userId, reading_date, time_slot, value]
        );

        return res.status(201).json({
            message: 'Glucose reading added successfully.',
            reading: result.rows[0]
        });

    } catch (error) {
        console.error('Add Reading Error:', error.message);

        if (error.code === '23505') {
            return res.status(409).json({
                message: 'A reading already exists for this time slot and date.'
            });
        }

        return res.status(500).json({
            message: 'Server error while adding reading.'
        });
    }
};


// GET ALL READINGS
const getAllReadings = async (req, res) => {
    try {
        const userId = req.user.id;

        const result = await pool.query(
            `SELECT id, reading_date, time_slot, value
             FROM glucose_readings
             WHERE user_id = $1
             ORDER BY reading_date DESC, id DESC`,
            [userId]
        );

        return res.status(200).json({
            count: result.rows.length,
            readings: result.rows
        });

    } catch (error) {
        console.error('Get Readings Error:', error.message);
        return res.status(500).json({
            message: 'Server error while fetching readings.'
        });
    }
};


// GET READING BY ID
const getReadingById = async (req, res) => {
    try {
        const userId = req.user.id;
        const readingId = req.params.id;

        const result = await pool.query(
            `SELECT id, reading_date, time_slot, value
             FROM glucose_readings
             WHERE id = $1 AND user_id = $2`,
            [readingId, userId]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: 'Reading not found.'
            });
        }

        return res.status(200).json({
            reading: result.rows[0]
        });

    } catch (error) {
        console.error('Get Reading Error:', error.message);
        return res.status(500).json({
            message: 'Server error while fetching reading.'
        });
    }
};


// UPDATE READING
const updateReading = async (req, res) => {
    try {
        const userId = req.user.id;
        const readingId = req.params.id;
        const { reading_date, time_slot, value } = req.body;

        if (!reading_date || !time_slot || value === undefined || value === null || value === '') {
            return res.status(400).json({
                message: 'Please enter all reading details.'
            });
        }

        if (!/^\d{4}-\d{2}-\d{2}$/.test(reading_date) ||
            Number.isNaN(Date.parse(reading_date))) {
            return res.status(400).json({
                message: 'Please enter a valid date.'
            });
        }

        const futureDate = await pool.query(
            'SELECT $1::date > CURRENT_DATE AS is_future',
            [reading_date]
        );

        if (futureDate.rows[0].is_future) {
            return res.status(400).json({
                message: 'Date cannot be in the future.'
            });
        }

        if (!Number.isInteger(value) || value < 40 || value > 600) {
            return res.status(400).json({
                message: 'Value must be between 40 and 600 mg/dl.'
            });
        }

        if (!validSlots.includes(time_slot)) {
            return res.status(400).json({
                message: 'Please select a valid time slot.'
            });
        }

        // Check whether this reading belongs to the logged-in user
        const existing = await pool.query(
            `SELECT id FROM glucose_readings
             WHERE id = $1 AND user_id = $2`,
            [readingId, userId]
        );

        if (existing.rows.length === 0) {
            return res.status(404).json({
                message: 'Reading not found.'
            });
        }

        // Check duplicate slot, excluding the current reading
        const duplicate = await pool.query(
            `SELECT id FROM glucose_readings
             WHERE user_id = $1
             AND reading_date = $2
             AND time_slot = $3
             AND id <> $4`,
            [userId, reading_date, time_slot, readingId]
        );

        if (duplicate.rows.length > 0) {
            return res.status(409).json({
                message: `You already have an ${time_slot} reading for this date.`
            });
        }

        // Check four-reading limit for the target date, excluding current reading
        const countResult = await pool.query(
            `SELECT COUNT(*) FROM glucose_readings
             WHERE user_id = $1
             AND reading_date = $2
             AND id <> $3`,
            [userId, reading_date, readingId]
        );

        if (Number(countResult.rows[0].count) >= 4) {
            return res.status(400).json({
                message: 'You can add only 4 readings per day.'
            });
        }

        const result = await pool.query(
            `UPDATE glucose_readings
             SET reading_date = $1, time_slot = $2, value = $3
             WHERE id = $4 AND user_id = $5
             RETURNING id, reading_date, time_slot, value`,
            [reading_date, time_slot, value, readingId, userId]
        );

        return res.status(200).json({
            message: 'Glucose reading updated successfully.',
            reading: result.rows[0]
        });

    } catch (error) {
        console.error('Update Reading Error:', error.message);

        if (error.code === '23505') {
            return res.status(409).json({
                message: 'A reading already exists for this time slot and date.'
            });
        }

        return res.status(500).json({
            message: 'Server error while updating reading.'
        });
    }
};


// DELETE READING
const deleteReading = async (req, res) => {
    try {
        const userId = req.user.id;
        const readingId = req.params.id;

        const result = await pool.query(
            `DELETE FROM glucose_readings
             WHERE id = $1 AND user_id = $2
             RETURNING id`,
            [readingId, userId]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: 'Reading not found.'
            });
        }

        return res.status(200).json({
            message: 'Glucose reading deleted successfully.'
        });

    } catch (error) {
        console.error('Delete Reading Error:', error.message);
        return res.status(500).json({
            message: 'Server error while deleting reading.'
        });
    }
};


module.exports = {
    addReading,
    getAllReadings,
    getReadingById,
    updateReading,
    deleteReading
};
