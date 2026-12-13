
require('dotenv').config();

const pool = require('../config/db');
const bcrypt = require('bcrypt');

const seedDatabase = async () => {
    try {
        // 1. Create a sample user
        const name = 'Demo User';
        const email = 'demo@example.com';
        const password = 'Demo@123';

        const hashedPassword = await bcrypt.hash(password, 10);

        // Check whether the user already exists
        let userResult = await pool.query(
            'SELECT id FROM users WHERE email = $1',
            [email]
        );

        let userId;

        if (userResult.rows.length > 0) {
            userId = userResult.rows[0].id;
            console.log('Demo user already exists.');
        } else {
            userResult = await pool.query(
                `INSERT INTO users (name, email, password_hash)
                 VALUES ($1, $2, $3)
                 RETURNING id`,
                [name, email, hashedPassword]
            );

            userId = userResult.rows[0].id;
            console.log('Demo user created.');
        }

        // 2. Insert sample glucose readings
        const readings = [
            ['2026-12-01', 'Morning (fasting)', 95],
            ['2026-12-01', 'After breakfast', 140],
            ['2026-12-01', 'After lunch', 155],
            ['2026-12-01', 'After dinner', 130],

            ['2026-12-05', 'Morning (fasting)', 100],
            ['2026-12-05', 'After breakfast', 145],

            ['2026-11-15', 'Morning (fasting)', 90],
            ['2026-11-15', 'After lunch', 150]
        ];

        for (const reading of readings) {
            await pool.query(
                `INSERT INTO glucose_readings
                 (user_id, reading_date, time_slot, value)
                 VALUES ($1, $2, $3, $4)
                 ON CONFLICT (user_id, reading_date, time_slot)
                 DO NOTHING`,
                [userId, ...reading]
            );
        }

        console.log('Sample glucose readings inserted.');
    } catch (error) {
        console.error('Seed error:', error.message);
    } finally {
        await pool.end();
    }
};

seedDatabase();
